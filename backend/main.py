
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(
    title="Customer Intent Detection API",
    description="Backend API for the AI-Based Customer Intent Detection System",
    version="1.0.0",
)

# Allow communication with the React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


class MessageRequest(BaseModel):
    message: str = Field(min_length=1, max_length=10000)


@app.get("/")
def home():
    return {
        "message": "Customer Intent Detection API is running",
        "status": "success",
    }


@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "model_loaded": False,
        "message": "Backend is running. ML model is not trained or loaded yet.",
    }


@app.post("/api/predict")
def predict_intent(request: MessageRequest):
    return {
        "status": "pending",
        "message": "The ML model has not been connected yet.",
        "input_message": request.message,
    }

