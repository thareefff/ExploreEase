import os
import google.generativeai as genai
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

# Gemini API Configuration
genai.configure(api_key="[AIzaSyDkjv-ljp81TVDxr9przXnL94Q_zRYWzw4")

# Generation config for Gemini
generation_config = {
    "temperature": 0.5,
    "top_p": 0.95,
    "top_k": 40,
    "max_output_tokens": 8192,
    "response_mime_type": "text/plain",
}

# Create the model
model = genai.GenerativeModel(
    model_name="gemini-2.5-flash-lite",
    generation_config=generation_config,
)

# FastAPI app
app = FastAPI()

# Enable CORS
origins = [
    "*",  # Replace "*" with specific origins if needed for security
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request model
class TravelRequest(BaseModel):
    budget: str
    starting_location: str
    group_size: int
    preference_type: str

# Travel recommendation endpoint
@app.post("/recommend_travel")
async def recommend_travel(request: TravelRequest):
    try:
        # Construct prompt for Gemini
        prompt = f"""
        Provide a structured travel recommendation based on the following details:
        - Budget: {request.budget}
        - Starting Location: {request.starting_location}
        - Group Size: {request.group_size}
        - Preference Type(s): {request.preference_type}

        Return the response in the following JSON format:

        {{
          "recommendations": [
            {{
              "destination": "Destination Name",
              "estimated_costs": {{
                "transportation": "Cost details",
                "accommodation": "Cost details",
                "activities": "Cost details",
                "food": "Cost details",
                "miscellaneous": "Cost details",
                "total": "Total cost"
              }},
              "accommodation_suggestions": ["Accommodation 1", "Accommodation 2"],
              "travel_logistics": "Details about transportation and planning",
              "best_time_to_visit": "Best time to visit",
              "activities": ["Activity 1", "Activity 2"]
            }}
          ]
        }}

        Ensure the response adheres to this format and is tailored to the user's inputs. If there are multiple preferences, provide multiple destination recommendations within the array.
        """

        # Start chat session and send message
        chat_session = model.start_chat(history=[])
        response = chat_session.send_message(prompt)

        # Return the recommendation
        return {
            "recommendation": response.text
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# Run with: uvicorn main:app --reload
