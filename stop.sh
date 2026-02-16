#!/bin/bash

# Smart Trek Nepal - Stop Script

echo "Stopping Smart Trek Nepal..."

# Function to kill process by PID file
kill_process() {
    local pid_file=$1
    local name=$2

    if [ -f "$pid_file" ]; then
        local pid=$(cat "$pid_file")
        if ps -p $pid > /dev/null; then
            echo "Stopping $name (PID: $pid)..."
            kill $pid
            # Wait for process to exit
            while ps -p $pid > /dev/null; do sleep 1; done
            echo "$name stopped."
        else
            echo "$name process not found (stale PID file)."
        fi
        rm "$pid_file"
    else
        echo "No PID file found for $name."
    fi
}

kill_process ".backend.pid" "Backend"
kill_process ".frontend.pid" "Frontend"

# Fallback cleanup (in case scripts were killed forcefully or PIDs lost)
echo "Cleaning up any remaining processes..."
pkill -f "uvicorn app.main:app" || true
pkill -f "vite" || true

echo "Smart Trek Nepal stopped."
