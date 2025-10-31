# RoadSense AI Backend

FastAPI backend server for RoadSense AI, providing Gemini AI-powered chat functionality for road infrastructure monitoring and maintenance assistance.

## Features

- RESTful API with FastAPI
- Integration with Google Gemini 2.0 Flash API
- CORS enabled for frontend communication
- Async/await architecture for optimal performance
- Environment variable configuration for API keys

## Prerequisites

- Python 3.8 or higher
- pip (Python package installer)

## Setup Instructions

### 1. Install Python Dependencies

```powershell
# Navigate to the backend directory
cd backend

# Install required packages
pip install -r requirements.txt
```

### 2. Configure Environment Variables

The API key is already configured in `.env`, but you can modify it if needed:

```env
GEMINI_API_KEY=your_api_key_here
```

### 3. Run the Backend Server

```powershell
# Start the FastAPI server with auto-reload
python main.py
```

Or using uvicorn directly:

```powershell
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

The server will start on `http://localhost:8000`

## API Endpoints

### `GET /`
Root endpoint with API information.

**Response:**
```json
{
  "message": "RoadSense AI Backend API",
  "version": "1.0.0",
  "endpoints": {
    "chat": "/api/chat",
    "health": "/health"
  }
}
```

### `GET /health`
Health check endpoint.

**Response:**
```json
{
  "status": "healthy",
  "service": "roadsense-backend"
}
```

### `POST /api/chat`
Chat endpoint for Gemini AI integration.

**Request Body:**
```json
{
  "messages": [
    {
      "role": "user",
      "content": "What are the best practices for road maintenance?"
    }
  ],
  "message": "What are the best practices for road maintenance?"
}
```

**Response:**
```json
{
  "response": "Here are the best practices for road maintenance...",
  "success": true
}
```

**Error Response:**
```json
{
  "detail": "Error message here"
}
```

## Architecture

- **Framework:** FastAPI (modern, high-performance Python web framework)
- **HTTP Client:** httpx (async HTTP client for API calls)
- **AI Model:** Google Gemini 2.0 Flash via REST API
- **CORS:** Configured to allow requests from frontend (localhost:8080, localhost:5173)

## Configuration

### Generation Parameters

The Gemini API is configured with the following parameters in `main.py`:

```python
"generationConfig": {
    "temperature": 0.7,      # Controls randomness (0-1)
    "topK": 40,              # Limits token selection pool
    "topP": 0.95,            # Nucleus sampling threshold
    "maxOutputTokens": 1024  # Maximum response length
}
```

Adjust these values to fine-tune response quality and style.

### CORS Origins

To add more allowed origins, edit the `allow_origins` list in `main.py`:

```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:8080",
        "http://localhost:5173",
        "https://your-production-domain.com"  # Add your production URL
    ],
    ...
)
```

## Development

### Testing the API

You can test the API using curl or any HTTP client:

```powershell
# Test health endpoint
curl http://localhost:8000/health

# Test chat endpoint
curl -X POST http://localhost:8000/api/chat `
  -H "Content-Type: application/json" `
  -d '{"message": "Explain pothole detection using AI"}'
```

### API Documentation

FastAPI automatically generates interactive API documentation:

- **Swagger UI:** http://localhost:8000/docs
- **ReDoc:** http://localhost:8000/redoc

## Troubleshooting

### Port Already in Use

If port 8000 is already in use, you can run on a different port:

```powershell
uvicorn main:app --reload --port 8001
```

Remember to update the `VITE_BACKEND_URL` in your frontend `.env` file.

### Gemini API Errors

If you encounter API errors:

1. Verify your API key is correct in `.env`
2. Check your Google Cloud quota limits
3. Ensure you have network connectivity to `generativelanguage.googleapis.com`
4. Check the API response in terminal logs for detailed error messages

### CORS Issues

If frontend requests are blocked:

1. Verify the frontend URL is in the `allow_origins` list
2. Check browser console for specific CORS error messages
3. Ensure the backend server is running before making requests

## Production Deployment

For production deployment:

1. Set `reload=False` in `uvicorn.run()`
2. Use a production ASGI server like Gunicorn with Uvicorn workers
3. Configure proper environment variable management
4. Set up HTTPS with reverse proxy (nginx/traefik)
5. Implement rate limiting and authentication
6. Use a secrets manager for API keys

Example production command:

```bash
gunicorn main:app --workers 4 --worker-class uvicorn.workers.UvicornWorker --bind 0.0.0.0:8000
```

## License

This backend is part of the RoadSense AI project.
