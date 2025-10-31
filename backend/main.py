from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import httpx
import os
from typing import List, Optional

app = FastAPI(title="RoadSense AI Backend")

# Configure CORS to allow frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:8080", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Gemini API configuration
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "AIzaSyACO3wpWg-2qpmqHfoVn0xaGykz4KrfCoE")
GEMINI_API_URL = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key={GEMINI_API_KEY}"


class Message(BaseModel):
    role: str
    content: str


class ChatRequest(BaseModel):
    messages: Optional[List[Message]] = None
    message: Optional[str] = None  # Support single message requests too


class ChatResponse(BaseModel):
    response: str
    success: bool = True


@app.get("/")
async def root():
    return {
        "message": "RoadSense AI Backend API",
        "version": "1.0.0",
        "endpoints": {
            "chat": "/api/chat",
            "health": "/health"
        }
    }


@app.get("/health")
async def health_check():
    return {"status": "healthy", "service": "roadsense-backend"}


@app.post("/api/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    """
    Chat endpoint that forwards requests to Gemini API.
    Accepts either a list of messages or a single message string.
    """
    try:
        # Extract the user's message
        if request.message:
            user_message = request.message
        elif request.messages and len(request.messages) > 0:
            # Get the last user message
            user_message = request.messages[-1].content
        else:
            raise HTTPException(status_code=400, detail="No message provided")

        # Build context from message history for better responses
        context_prefix = """You are RoadSense AI Assistant, an expert in road infrastructure, 
maintenance, and smart city technology. Provide helpful, accurate information about:
- Road defect detection and classification
- Predictive maintenance strategies
- Infrastructure monitoring systems
- AI/ML applications in road management
- Best practices for road safety and maintenance

User question: """

        full_prompt = context_prefix + user_message

        # Prepare request payload for Gemini API
        gemini_payload = {
            "contents": [
                {
                    "parts": [
                        {
                            "text": full_prompt
                        }
                    ]
                }
            ],
            "generationConfig": {
                "temperature": 0.7,
                "topK": 40,
                "topP": 0.95,
                "maxOutputTokens": 1024,
            }
        }

        # Call Gemini API
        async with httpx.AsyncClient(timeout=30.0) as client:
            response = await client.post(
                GEMINI_API_URL,
                json=gemini_payload,
                headers={"Content-Type": "application/json"}
            )

            if response.status_code != 200:
                error_detail = response.text
                raise HTTPException(
                    status_code=response.status_code,
                    detail=f"Gemini API error: {error_detail}"
                )

            result = response.json()

            # Extract the generated text from Gemini's response
            if "candidates" in result and len(result["candidates"]) > 0:
                candidate = result["candidates"][0]
                if "content" in candidate and "parts" in candidate["content"]:
                    generated_text = candidate["content"]["parts"][0].get("text", "")
                    return ChatResponse(response=generated_text, success=True)

            # Fallback if response structure is unexpected
            raise HTTPException(
                status_code=500,
                detail="Unexpected response format from Gemini API"
            )

    except httpx.TimeoutException:
        raise HTTPException(
            status_code=504,
            detail="Request to Gemini API timed out"
        )
    except httpx.RequestError as e:
        raise HTTPException(
            status_code=503,
            detail=f"Failed to connect to Gemini API: {str(e)}"
        )
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Internal server error: {str(e)}"
        )


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000, reload=True)
