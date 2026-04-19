from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import pandas as pd
import numpy as np
from nltk.stem import WordNetLemmatizer
from nltk.corpus import stopwords 
from nltk.tokenize import word_tokenize 
import pickle
import google.generativeai as genai
from fastapi.middleware.cors import CORSMiddleware
import json
import re

# Hotel & Food Recommender API setup
df = None
rating_matrix = None
recommender = None
hotel = None

# Gemini API setup
genai.configure(api_key="AIzaSyDkjv-ljp81TVDxr9przXnL94Q_zRYWzw4")
generation_config = {
    "temperature": 0.5,
    "top_p": 0.95,
    "top_k": 40,
    "max_output_tokens": 8192,
    "response_mime_type": "text/plain",
}
model = genai.GenerativeModel(
    model_name="gemini-2.5-flash-lite",
    generation_config=generation_config,
)

# Combined FastAPI app
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Your frontend's URL
    allow_credentials=True,
    allow_methods=["*"],  # Allow all HTTP methods (GET, POST, etc.)
    allow_headers=["*"],  # Allow all headers
)

@app.on_event("startup")
async def load_data():
    global df, rating_matrix, recommender, hotel
    try:
        with open('hotel/hotel.pkl', 'rb') as f:
            hotel = pickle.load(f)
        print('Hotel data loaded...')

        with open('food/df.pkl', 'rb') as f:
            df = pickle.load(f)
        print('df loaded...')
        
        with open('food/rating_matrix.pkl', 'rb') as f:
            rating_matrix = pickle.load(f)
        print('rating_matrix loaded...')
        
        with open('food/recommender.pkl', 'rb') as f:
            recommender = pickle.load(f)
        print('recommender loaded...')
    except Exception as e:
        print(f"Error loading pickle files: {e}")

# --- Request Models ---
class RecommendationRequest(BaseModel):
    title: str

class HotelRecommendationRequest(BaseModel):
    city: str
    number_of_guests: int
    features: str

class TravelRequest(BaseModel):
    budget: str
    starting_location: str
    group_size: int
    preference_type: str

class ItineraryRequest(BaseModel):
    destination: str
    duration_days: int
    budget: str
    interests: str = ""
    group_size: int = 1

def Get_Food_Recommendations(title: str):
    user = df[df['Name'] == title]
    if user.empty:
        raise HTTPException(status_code=404, detail="Food not found")
    user_index = np.where(rating_matrix.index == int(user['Food_ID']))[0][0]
    user_ratings = rating_matrix.iloc[user_index]
    reshaped = user_ratings.values.reshape(1, -1)
    distances, indices = recommender.kneighbors(reshaped, n_neighbors=16)
    nearest_neighbors_indices = rating_matrix.iloc[indices[0]].index[1:]
    nearest_neighbors = pd.DataFrame({'Food_ID': nearest_neighbors_indices})
    result = pd.merge(nearest_neighbors, df, on='Food_ID', how='left')
    return result[['Name']].head().to_dict(orient='records')

def requirementbased(city, number, features):
    hotel['city'] = hotel['city'].str.lower()
    hotel['roomamenities'] = hotel['roomamenities'].str.lower()
    features = features.lower()
    features_tokens = word_tokenize(features)
    sw = stopwords.words('english')
    lemm = WordNetLemmatizer()
    f1_set = {w for w in features_tokens if w not in sw}
    f_set = set(lemm.lemmatize(se) for se in f1_set)
    reqbased = hotel[hotel['city'] == city.lower()]
    reqbased = reqbased[reqbased['guests_no'] == number]
    reqbased = reqbased.set_index(np.arange(reqbased.shape[0]))
    cos = []
    for i in range(reqbased.shape[0]):
        temp_tokens = word_tokenize(reqbased['roomamenities'][i])
        temp1_set = {w for w in temp_tokens if w not in sw}
        temp_set = set(lemm.lemmatize(se) for se in temp1_set)
        rvector = temp_set.intersection(f_set)
        cos.append(len(rvector))
    reqbased['similarity'] = cos
    reqbased = reqbased.sort_values(by='similarity', ascending=False)
    reqbased.drop_duplicates(subset='hotelcode', keep='first', inplace=True)
    return reqbased[['hotelname', 'roomtype', 'guests_no', 'starrating', 'address', 'roomamenities', 'ratedescription']].head(5)

def clean_json_response(response):
    """Removes markdown JSON formatting from the response"""
    cleaned = re.sub(r'```json\s*', '', response)
    cleaned = re.sub(r'```\s*', '', cleaned)
    return cleaned.strip()

# --- Endpoints ---

@app.post("/food_recommendations/")
async def get_recommendations(request: RecommendationRequest):
    if df is None:
        raise HTTPException(status_code=503, detail="Food data not loaded yet")
    title = request.title
    recommendations = Get_Food_Recommendations(title)
    return {"recommendations": recommendations}

@app.post("/hotel_recommendations/")
async def get_hotel_recommendations(request: HotelRecommendationRequest):
    if hotel is None:
        raise HTTPException(status_code=503, detail="Hotel data not loaded yet")
    city = request.city
    number_of_guests = request.number_of_guests
    features = request.features
    recommendations = requirementbased(city, number_of_guests, features)
    return {"recommendations": recommendations.to_dict(orient="records")}

@app.post("/recommend_travel")
async def recommend_travel(request: TravelRequest):
    try:
        prompt = f"""
        Provide Multiple travel recommendations in JSON format based on the following details:
        - Budget: {request.budget}
        - Starting Location: {request.starting_location}
        - Group Size: {request.group_size}
        - Preference Type: {request.preference_type}

        Return ONLY a valid JSON array (no markdown, no extra text) in this structure:
        [
          {{
            "recommended_destinations": {{
              "name": "string",
              "description": "string",
              "highlights": ["string"]
            }},
            "estimated_costs": {{
              "flights": 0,
              "accommodation": 0,
              "daily_expenses": 0,
              "total_cost": 0,
              "currency": "INR"
            }},
            "accommodation": [
              {{
                "type": "string",
                "price_range": "string",
                "suggested_options": ["string"]
              }}
            ],
            "travel_logistics": {{
              "recommended_transport": "string",
              "travel_duration": "string",
              "visa_requirements": "string",
              "local_transportation": "string"
            }},
            "best_time_to_visit": {{
              "recommended_months": ["string"],
              "weather": "string",
              "peak_season": "string",
              "off_peak_season": "string"
            }}
          }}
        ]
        """
        chat_session = model.start_chat(history=[])
        response = chat_session.send_message(prompt)
        rr = clean_json_response(response.text)
        return {"recommendation": rr}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/generate-itinerary")
async def generate_itinerary(request: ItineraryRequest):
    """
    Generate a day-by-day itinerary using Gemini AI.
    This is the endpoint the frontend calls for AI-generated itineraries.
    """
    try:
        prompt = f"""
        Generate a detailed {request.duration_days}-day travel itinerary for {request.destination}.
        - Budget: {request.budget}
        - Group Size: {request.group_size} people
        - Interests: {request.interests if request.interests else "General sightseeing"}

        Return ONLY a valid JSON array (no markdown, no extra text).
        Each element represents one day:
        [
          {{
            "day": 1,
            "theme": "Arrival & City Overview",
            "activities": [
              {{
                "time": "09:00",
                "activity": "Activity name",
                "location": "Specific location/address",
                "cost": 20,
                "notes": "Brief tip or note"
              }}
            ],
            "accommodation": "Suggested hotel/area",
            "estimated_daily_cost": 150
          }}
        ]
        """
        chat_session = model.start_chat(history=[])
        response = chat_session.send_message(prompt)
        cleaned = clean_json_response(response.text)
        
        # Try to parse and return as proper JSON
        try:
            itinerary = json.loads(cleaned)
            return {"itinerary": itinerary, "destination": request.destination, "days": request.duration_days}
        except json.JSONDecodeError:
            # Return as raw string if parsing fails
            return {"itinerary": cleaned, "destination": request.destination, "days": request.duration_days}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Run the app — PORT 8001 (Node.js uses 8000)
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)
