#!/bin/bash
# RoadSense AI - Quick Start Script (Linux/Mac)
# Run this script to start both frontend and backend servers

echo "Starting RoadSense AI..."
echo ""

# Check if backend directory exists
if [ ! -d "backend" ]; then
    echo "Error: backend directory not found!"
    exit 1
fi

# Start backend server in background
echo "Starting FastAPI backend server on port 8000..."
cd backend
uvicorn main:app --reload --host 0.0.0.0 --port 8000 &
BACKEND_PID=$!
cd ..

# Wait for backend to start
sleep 2

# Start frontend server
echo "Starting Vite frontend server on port 8080..."
echo ""
echo "Both servers are running..."
echo "Frontend: http://localhost:8080"
echo "Backend API: http://localhost:8000"
echo "API Docs: http://localhost:8000/docs"
echo ""
echo "Press Ctrl+C to stop both servers"
echo ""

# Trap Ctrl+C to kill both processes
trap "kill $BACKEND_PID; exit" INT

npm run dev
