/**
 * localDb.js — Local JSON File Database
 * Replaces MongoDB/Mongoose with a flat-file JSON database.
 * Provides a Mongoose-compatible API so controllers need NO changes.
 */

const fs = require("fs");
const path = require("path");
const { v4: uuidv4 } = require("uuid");

const DATA_DIR = path.join(__dirname, "../data");

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// ─── Helper: generate a Mongo-like ID ──────────────────────────────────────
function newId() {
  return uuidv4().replace(/-/g, "").substring(0, 24);
}

// ─── Helper: match a document against a query object ─────────────────────
function matchesQuery(doc, query) {
  if (!query || Object.keys(query).length === 0) return true;

  for (const [key, val] of Object.entries(query)) {
    if (key === "$or") {
      if (!val.some((subQuery) => matchesQuery(doc, subQuery))) return false;
      continue;
    }
    if (key === "$and") {
      if (!val.every((subQuery) => matchesQuery(doc, subQuery))) return false;
      continue;
    }

    const docVal = getNestedValue(doc, key);

    if (val !== null && typeof val === "object" && !Array.isArray(val)) {
      // operator object
      for (const [op, opVal] of Object.entries(val)) {
        if (op === "$nin") {
          const ids = (opVal || []).map((v) => v.toString());
          if (ids.includes((docVal || "").toString())) return false;
        } else if (op === "$in") {
          const ids = (opVal || []).map((v) => v.toString());
          if (!ids.includes((docVal || "").toString())) return false;
        } else if (op === "$ne") {
          if ((docVal || "").toString() === (opVal || "").toString()) return false;
        } else if (op === "$gte") {
          if (docVal < opVal) return false;
        } else if (op === "$lte") {
          if (docVal > opVal) return false;
        } else if (op === "$gt") {
          if (docVal <= opVal) return false;
        } else if (op === "$lt") {
          if (docVal >= opVal) return false;
        } else if (op === "$regex") {
          const flags = val.$options || "";
          const re = new RegExp(opVal, flags);
          if (!re.test((docVal || "").toString())) return false;
        } else if (op === "$options") {
          // handled inside $regex branch — skip standalone
        } else if (op === "$near") {
          // geo query — skip (not supported in file DB), return all
        } else if (op === "$exists") {
          const exists = docVal !== undefined && docVal !== null;
          if (opVal && !exists) return false;
          if (!opVal && exists) return false;
        }
      }
    } else {
      // Direct equality match (also handles ObjectId-like string comparison)
      const docValStr = Array.isArray(docVal)
        ? docVal.map((v) => v.toString())
        : (docVal === undefined || docVal === null ? "" : docVal.toString());

      const targetStr = val === null || val === undefined ? "" : val.toString();

      if (Array.isArray(docValStr)) {
        if (!docValStr.includes(targetStr)) return false;
      } else {
        if (docValStr !== targetStr) return false;
      }
    }
  }
  return true;
}

// ─── Helper: get nested key value (e.g. "participants.user") ─────────────
function getNestedValue(obj, keyPath) {
  const parts = keyPath.split(".");
  let cur = obj;
  for (const part of parts) {
    if (cur === null || cur === undefined) return undefined;
    if (Array.isArray(cur)) {
      // Return array of nested values
      return cur.map((item) => getNestedValue(item, part));
    }
    cur = cur[part];
  }
  return cur;
}

// ─── Helper: apply $set, $addToSet, $pull, $push, $inc updates ───────────
function applyUpdate(doc, update) {
  const newDoc = JSON.parse(JSON.stringify(doc)); // deep clone

  for (const [op, fields] of Object.entries(update)) {
    if (op === "$set") {
      for (const [k, v] of Object.entries(fields)) {
        setNestedValue(newDoc, k, v);
      }
    } else if (op === "$addToSet") {
      for (const [k, v] of Object.entries(fields)) {
        const arr = getNestedValue(newDoc, k) || [];
        const vStr = typeof v === "object" ? JSON.stringify(v) : v.toString();
        const exists = arr.some(
          (item) =>
            (typeof item === "object" ? JSON.stringify(item) : item.toString()) === vStr
        );
        if (!exists) arr.push(v);
        setNestedValue(newDoc, k, arr);
      }
    } else if (op === "$pull") {
      for (const [k, v] of Object.entries(fields)) {
        let arr = getNestedValue(newDoc, k) || [];
        arr = arr.filter((item) => {
          if (typeof v === "object" && v !== null) {
            return !matchesQuery(item, v);
          }
          return item.toString() !== v.toString();
        });
        setNestedValue(newDoc, k, arr);
      }
    } else if (op === "$push") {
      for (const [k, v] of Object.entries(fields)) {
        const arr = getNestedValue(newDoc, k) || [];
        if (v && v.$each) {
          arr.push(...v.$each);
        } else {
          arr.push(v);
        }
        setNestedValue(newDoc, k, arr);
      }
    } else if (op === "$inc") {
      for (const [k, v] of Object.entries(fields)) {
        const cur = getNestedValue(newDoc, k) || 0;
        setNestedValue(newDoc, k, cur + v);
      }
    } else if (op === "$unset") {
      for (const k of Object.keys(fields)) {
        setNestedValue(newDoc, k, undefined);
      }
    } else {
      // Plain field update (no operator)
      setNestedValue(newDoc, op, fields);
    }
  }

  newDoc.updatedAt = new Date().toISOString();
  return newDoc;
}

function setNestedValue(obj, keyPath, value) {
  const parts = keyPath.split(".");
  let cur = obj;
  for (let i = 0; i < parts.length - 1; i++) {
    if (cur[parts[i]] === undefined || cur[parts[i]] === null) {
      cur[parts[i]] = {};
    }
    cur = cur[parts[i]];
  }
  if (value === undefined) {
    delete cur[parts[parts.length - 1]];
  } else {
    cur[parts[parts.length - 1]] = value;
  }
}

// ─── Helper: pick specific fields from a document ─────────────────────────
function selectFields(doc, fields) {
  if (!fields) return doc;
  const fieldList = typeof fields === "string" ? fields.split(" ") : fields;
  const result = { _id: doc._id };
  for (const f of fieldList) {
    const trimmed = f.trim();
    if (trimmed.startsWith("-")) continue; // exclusion not supported
    if (trimmed) {
      const val = getNestedValue(doc, trimmed);
      if (val !== undefined) setNestedValue(result, trimmed, val);
    }
  }
  return result;
}

// ─── Query Builder (chainable, like Mongoose) ─────────────────────────────
class QueryBuilder {
  constructor(collection, docs) {
    this._collection = collection;
    this._docs = docs; // pre-filtered docs
    this._selectFields = null;
    this._populateDefs = [];
    this._sortDef = null;
    this._limitCount = null;
    this._skipCount = 0;
    this._resolvePromise = null;
  }

  select(fields) {
    this._selectFields = fields;
    return this;
  }

  populate(path, fields) {
    this._populateDefs.push({ path, fields });
    return this;
  }

  sort(sortObj) {
    this._sortDef = sortObj;
    return this;
  }

  limit(n) {
    this._limitCount = n;
    return this;
  }

  skip(n) {
    this._skipCount = n;
    return this;
  }

  lean() {
    return this;
  }

  // Execute and return promise
  exec() {
    return this._resolve();
  }

  _resolve() {
    let docs = [...this._docs];

    // Sort
    if (this._sortDef) {
      for (const [key, dir] of Object.entries(this._sortDef)) {
        docs.sort((a, b) => {
          const av = getNestedValue(a, key) || "";
          const bv = getNestedValue(b, key) || "";
          if (av < bv) return dir === -1 || dir === "desc" ? 1 : -1;
          if (av > bv) return dir === -1 || dir === "desc" ? -1 : 1;
          return 0;
        });
      }
    }

    // Skip + Limit
    if (this._skipCount) docs = docs.slice(this._skipCount);
    if (this._limitCount) docs = docs.slice(0, this._limitCount);

    // Select
    if (this._selectFields) {
      docs = docs.map((d) => selectFields(d, this._selectFields));
    }

    // Populate
    for (const popDef of this._populateDefs) {
      docs = docs.map((doc) =>
        populateDoc(doc, popDef.path, popDef.fields, this._collection._db)
      );
    }

    return Promise.resolve(docs);
  }

  // Make thenable (await on QueryBuilder directly)
  then(resolve, reject) {
    return this._resolve().then(resolve, reject);
  }

  catch(reject) {
    return this._resolve().catch(reject);
  }
}

// ─── Single-doc Query Builder ──────────────────────────────────────────────
class SingleQueryBuilder {
  constructor(collection, doc) {
    this._collection = collection;
    this._doc = doc;
    this._populateDefs = [];
    this._selectFields = null;
  }

  select(fields) {
    this._selectFields = fields;
    return this;
  }

  populate(path, fields) {
    this._populateDefs.push({ path, fields });
    return this;
  }

  lean() {
    return this;
  }

  _resolve() {
    let doc = this._doc ? { ...this._doc } : null;
    if (!doc) return Promise.resolve(null);

    if (this._selectFields) {
      doc = selectFields(doc, this._selectFields);
    }

    for (const popDef of this._populateDefs) {
      doc = populateDoc(doc, popDef.path, popDef.fields, this._collection._db);
    }

    return Promise.resolve(doc);
  }

  then(resolve, reject) {
    return this._resolve().then(resolve, reject);
  }

  catch(reject) {
    return this._resolve().catch(reject);
  }
}

// ─── Populate helper ──────────────────────────────────────────────────────
function populateDoc(doc, pathStr, fields, db) {
  if (!doc) return doc;
  doc = JSON.parse(JSON.stringify(doc));

  const parts = pathStr.split(".");
  const rootKey = parts[0];
  const subPath = parts.slice(1).join(".");

  if (Array.isArray(doc[rootKey])) {
    doc[rootKey] = doc[rootKey].map((item) => {
      if (subPath) {
        // nested populate (e.g. "participants.user")
        if (item && item[subPath]) {
          const refId = item[subPath]?.toString?.() || item[subPath];
          const resolved = resolveRef(refId, fields, db);
          if (resolved) item[subPath] = resolved;
        }
        return item;
      } else {
        const refId = item?.toString?.() || item;
        return resolveRef(refId, fields, db) || item;
      }
    });
  } else if (doc[rootKey]) {
    if (subPath) {
      const sub = doc[rootKey];
      if (sub && sub[subPath]) {
        const refId = sub[subPath]?.toString?.() || sub[subPath];
        const resolved = resolveRef(refId, fields, db);
        if (resolved) doc[rootKey][subPath] = resolved;
      }
    } else {
      const refId = doc[rootKey]?.toString?.() || doc[rootKey];
      const resolved = resolveRef(refId, fields, db);
      if (resolved) doc[rootKey] = resolved;
    }
  }

  return doc;
}

function resolveRef(refId, fields, db) {
  if (!refId || !db) return null;
  const idStr = refId.toString();

  // Try all collections to find the referenced document
  for (const [, collection] of Object.entries(db._collections)) {
    const found = collection._data.find((d) => d._id === idStr);
    if (found) {
      return fields ? selectFields(found, fields) : { ...found };
    }
  }
  return null;
}

// ─── Collection class ──────────────────────────────────────────────────────
class Collection {
  constructor(name, db) {
    this._name = name;
    this._db = db;
    this._filePath = path.join(DATA_DIR, `${name}.json`);
    this._data = this._load();
  }

  _load() {
    try {
      if (fs.existsSync(this._filePath)) {
        return JSON.parse(fs.readFileSync(this._filePath, "utf8"));
      }
    } catch (e) {
      console.error(`[localDb] Error loading ${this._name}:`, e.message);
    }
    return [];
  }

  _save() {
    try {
      fs.writeFileSync(this._filePath, JSON.stringify(this._data, null, 2));
    } catch (e) {
      console.error(`[localDb] Error saving ${this._name}:`, e.message);
    }
  }

  // ── CRUD ─────────────────────────────────────────────────────────────────

  create(data) {
    const isArray = Array.isArray(data);
    const docs = isArray ? data : [data];

    const created = docs.map((d) => {
      const doc = {
        ...d,
        _id: d._id || newId(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      this._data.push(doc);
      return doc;
    });

    this._save();
    const result = isArray ? created : created[0];

    // Return a SingleQueryBuilder so .populate() chains work
    return new SingleQueryBuilder(this, isArray ? created[0] : created[0]);
  }

  find(query = {}) {
    const matched = this._data.filter((doc) => matchesQuery(doc, query));
    return new QueryBuilder(this, matched);
  }

  findById(id) {
    if (!id) return new SingleQueryBuilder(this, null);
    const doc = this._data.find((d) => d._id === id.toString());
    return new SingleQueryBuilder(this, doc || null);
  }

  findOne(query = {}) {
    const doc = this._data.find((d) => matchesQuery(d, query));
    return new SingleQueryBuilder(this, doc || null);
  }

  findByIdAndUpdate(id, update, options = {}) {
    const idx = this._data.findIndex((d) => d._id === id.toString());
    if (idx === -1) return new SingleQueryBuilder(this, null);

    const before = this._data[idx];
    this._data[idx] = applyUpdate(before, update);
    this._save();

    const returnDoc = options.new !== false ? this._data[idx] : before;
    return new SingleQueryBuilder(this, returnDoc);
  }

  findOneAndUpdate(query, update, options = {}) {
    const idx = this._data.findIndex((d) => matchesQuery(d, query));
    if (idx === -1) {
      if (options.upsert) {
        const newDoc = {
          ...query,
          ...update.$set,
          _id: newId(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        this._data.push(newDoc);
        this._save();
        return new SingleQueryBuilder(this, newDoc);
      }
      return new SingleQueryBuilder(this, null);
    }

    const before = this._data[idx];
    this._data[idx] = applyUpdate(before, update);
    this._save();

    const returnDoc = options.new !== false ? this._data[idx] : before;
    return new SingleQueryBuilder(this, returnDoc);
  }

  findByIdAndDelete(id) {
    const idx = this._data.findIndex((d) => d._id === id.toString());
    if (idx === -1) return new SingleQueryBuilder(this, null);
    const [deleted] = this._data.splice(idx, 1);
    this._save();
    return new SingleQueryBuilder(this, deleted);
  }

  deleteOne(query) {
    const idx = this._data.findIndex((d) => matchesQuery(d, query));
    if (idx !== -1) {
      this._data.splice(idx, 1);
      this._save();
    }
    return Promise.resolve({ deletedCount: idx !== -1 ? 1 : 0 });
  }

  deleteMany(query) {
    const before = this._data.length;
    this._data = this._data.filter((d) => !matchesQuery(d, query));
    const count = before - this._data.length;
    this._save();
    return Promise.resolve({ deletedCount: count });
  }

  updateMany(query, update) {
    let count = 0;
    this._data = this._data.map((doc) => {
      if (matchesQuery(doc, query)) {
        count++;
        return applyUpdate(doc, update);
      }
      return doc;
    });
    this._save();
    return Promise.resolve({ modifiedCount: count });
  }

  countDocuments(query = {}) {
    const count = this._data.filter((d) => matchesQuery(d, query)).length;
    return Promise.resolve(count);
  }

  // ── save() support: for when controllers do doc.save() ───────────────────
  _saveDoc(doc) {
    const idx = this._data.findIndex((d) => d._id === doc._id);
    if (idx !== -1) {
      this._data[idx] = { ...doc, updatedAt: new Date().toISOString() };
    } else {
      this._data.push({ ...doc, updatedAt: new Date().toISOString() });
    }
    this._save();
  }

  // ── aggregate (simplified — supports $match, $sort, $group, $lookup) ─────
  aggregate(pipeline) {
    let docs = [...this._data];

    for (const stage of pipeline) {
      if (stage.$match) {
        docs = docs.filter((d) => matchesQuery(d, stage.$match));
      } else if (stage.$sort) {
        for (const [key, dir] of Object.entries(stage.$sort)) {
          docs.sort((a, b) => {
            const av = getNestedValue(a, key);
            const bv = getNestedValue(b, key);
            if (av < bv) return dir === -1 ? 1 : -1;
            if (av > bv) return dir === -1 ? -1 : 1;
            return 0;
          });
        }
      } else if (stage.$limit) {
        docs = docs.slice(0, stage.$limit);
      } else if (stage.$skip) {
        docs = docs.slice(stage.$skip);
      } else if (stage.$group) {
        // simplified $group — just groups by _id field
        const groups = {};
        for (const doc of docs) {
          const idExpr = stage.$group._id;
          let groupKey;

          if (typeof idExpr === "string" && idExpr.startsWith("$")) {
            groupKey = (getNestedValue(doc, idExpr.slice(1)) || "").toString();
          } else {
            groupKey = JSON.stringify(idExpr);
          }

          if (!groups[groupKey]) {
            groups[groupKey] = { _id: groupKey, _docs: [] };
          }
          groups[groupKey]._docs.push(doc);

          // compute accumulators
          for (const [field, expr] of Object.entries(stage.$group)) {
            if (field === "_id") continue;
            if (expr.$first) {
              if (groups[groupKey][field] === undefined) {
                const key2 = expr.$first.replace("$", "");
                groups[groupKey][field] = getNestedValue(doc, key2);
              }
            } else if (expr.$sum !== undefined) {
              groups[groupKey][field] = (groups[groupKey][field] || 0);
              if (typeof expr.$sum === "number") {
                groups[groupKey][field] += expr.$sum;
              } else if (typeof expr.$sum === "string") {
                const val = getNestedValue(doc, expr.$sum.replace("$", "")) || 0;
                groups[groupKey][field] += val;
              } else if (expr.$sum && expr.$sum.$cond) {
                // evaluate $cond
                const cond = expr.$sum.$cond;
                const test = evaluateCond(cond[0] || cond.if, doc);
                groups[groupKey][field] += test ? (cond[1] ?? cond.then ?? 1) : (cond[2] ?? cond.else ?? 0);
              }
            } else if (expr.$push) {
              if (!groups[groupKey][field]) groups[groupKey][field] = [];
              const key2 = expr.$push === "$$ROOT" ? null : expr.$push.replace("$", "");
              groups[groupKey][field].push(key2 ? getNestedValue(doc, key2) : doc);
            }
          }
        }
        docs = Object.values(groups).map((g) => {
          const { _docs, ...rest } = g;
          return rest;
        });
      } else if (stage.$lookup) {
        const { from, localField, foreignField, as } = stage.$lookup;
        const foreignCollection = this._db._collections[from];
        docs = docs.map((doc) => {
          const localVal = getNestedValue(doc, localField);
          const matched = foreignCollection
            ? foreignCollection._data.filter(
                (fd) =>
                  (getNestedValue(fd, foreignField) || "").toString() ===
                  (localVal || "").toString()
              )
            : [];
          return { ...doc, [as]: matched };
        });
      } else if (stage.$project) {
        docs = docs.map((doc) => {
          const result = {};
          for (const [k, v] of Object.entries(stage.$project)) {
            if (v === 1 || v === true) {
              const val = getNestedValue(doc, k);
              if (val !== undefined) setNestedValue(result, k, val);
            }
          }
          if (!result._id) result._id = doc._id;
          return result;
        });
      }
    }

    return Promise.resolve(docs);
  }
}

function evaluateCond(expr, doc) {
  if (!expr) return false;
  if (expr.$and) return expr.$and.every((e) => evaluateCond(e, doc));
  if (expr.$or) return expr.$or.some((e) => evaluateCond(e, doc));
  if (expr.$eq) {
    const [a, b] = expr.$eq;
    const av = typeof a === "string" && a.startsWith("$") ? getNestedValue(doc, a.slice(1)) : a;
    const bv = typeof b === "string" && b.startsWith("$") ? getNestedValue(doc, b.slice(1)) : b;
    return (av || "").toString() === (bv || "").toString();
  }
  return false;
}

// ─── Database class ────────────────────────────────────────────────────────
class LocalDatabase {
  constructor() {
    this._collections = {};
  }

  collection(name) {
    if (!this._collections[name]) {
      this._collections[name] = new Collection(name, this);
    }
    return this._collections[name];
  }
}

// ─── Singleton DB instance ─────────────────────────────────────────────────
const db = new LocalDatabase();

// ─── Model Factory: wraps a Collection and adds Document-like behaviour ───
function createModel(collectionName) {
  const col = db.collection(collectionName);

  // We return a Proxy so `new Model({...})` and `Model.find()` both work
  const ModelClass = function (data) {
    // When called with `new`, support instance methods like .save()
    Object.assign(this, data);
    if (!this._id) this._id = newId();
    if (!this.createdAt) this.createdAt = new Date().toISOString();
    this.updatedAt = new Date().toISOString();

    this.save = async () => {
      col._saveDoc(this);
      return this;
    };
  };

  // Static Mongoose-like methods — delegate to collection
  ModelClass.find = (q) => col.find(q);
  ModelClass.findById = (id) => col.findById(id);
  ModelClass.findOne = (q) => col.findOne(q);
  ModelClass.create = (data) => {
    if (Array.isArray(data)) {
      const results = data.map((d) => {
        const doc = {
          ...d,
          _id: d._id || newId(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        col._data.push(doc);
        return doc;
      });
      col._save();
      return Promise.resolve(results);
    }
    const doc = {
      ...data,
      _id: data._id || newId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    col._data.push(doc);
    col._save();
    // Return SingleQueryBuilder so .populate() chains work
    return new SingleQueryBuilder(col, doc);
  };
  ModelClass.findByIdAndUpdate = (id, update, opts) => col.findByIdAndUpdate(id, update, opts);
  ModelClass.findOneAndUpdate = (q, update, opts) => col.findOneAndUpdate(q, update, opts);
  ModelClass.findByIdAndDelete = (id) => col.findByIdAndDelete(id);
  ModelClass.deleteOne = (q) => col.deleteOne(q);
  ModelClass.deleteMany = (q) => col.deleteMany(q);
  ModelClass.updateMany = (q, update) => col.updateMany(q, update);
  ModelClass.countDocuments = (q) => col.countDocuments(q);
  ModelClass.aggregate = (pipeline) => col.aggregate(pipeline);
  ModelClass._col = col;
  ModelClass._db = db;

  // Allow User.populate(...) on arrays
  ModelClass.populate = (docs, popDef) => {
    const populated = (Array.isArray(docs) ? docs : [docs]).map((doc) =>
      populateDoc(doc, popDef.path, popDef.select || popDef.fields, db)
    );
    return Promise.resolve(Array.isArray(docs) ? populated : populated[0]);
  };

  return ModelClass;
}

module.exports = { createModel, db, newId };
