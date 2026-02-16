#!/bin/bash

# Smart Trek Nepal - Start Script

# Function to check if a port is in use
check_port() {
    local port=$1
    if lsof -Pi :$port -sTCP:LISTEN -t >/dev/null ; then
        echo "Error: Port $port is already in use."
        return 1
    fi
    return 0
}

# Check ports 8000 (Backend) and 5173 (Frontend default)
check_port 8000 || exit 1
check_port 5173 || echo "Warning: Port 5173 might be in use, Vite will try next available port."

# Start Backend
echo "Starting Backend..."
cd backend
if [ -d "venv" ]; then
    source venv/bin/activate
fi
# Run uvicorn in background
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000 &
BACKEND_PID=$!
echo "Backend started with PID: $BACKEND_PID"
cd ..

# Start Frontend
echo "Starting Frontend..."
cd frontend
# Run npm dev in background
npm run dev -- --host &
FRONTEND_PID=$!
echo "Frontend started with PID: $FRONTEND_PID"
cd ..

# Save PIDs to file
echo $BACKEND_PID > .backend.pid
echo $FRONTEND_PID > .frontend.pid

echo "Smart Trek Nepal started!"
echo "Backend running on http://localhost:8000"
echo "Frontend running on http://localhost:5173"
