/**
 * Auth Middleware
 * Reads the user object from the "user" header (sent by frontend as JSON.stringify(user))
 * and attaches it to req.user so all controllers can access req.user._id
 */
const protect = (req, res, next) => {
  try {
    const userHeader = req.headers["user"];
    if (!userHeader) {
      return res.status(401).json({ message: "Not authorized, no user header" });
    }

    const user = JSON.parse(userHeader);

    if (!user || !user._id) {
      return res.status(401).json({ message: "Not authorized, invalid user data" });
    }

    req.user = user;
    next();
  } catch (error) {
    console.error("Auth middleware error:", error);
    return res.status(401).json({ message: "Not authorized, malformed user header" });
  }
};

module.exports = { protect };
