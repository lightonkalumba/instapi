#!/bin/bash

# InstAPI Backend Run Script

echo "🚀 Starting InstAPI Backend..."

# Check if virtual environment exists
if [ ! -d "venv" ]; then
    echo "❌ Virtual environment not found. Running setup..."
    ./setup.sh
    exit 1
fi

# Activate virtual environment
source venv/bin/activate

# Check if .env file exists
if [ ! -f .env ]; then
    echo "❌ .env file not found. Please create it from .env.example"
    exit 1
fi

# Start the server
echo "🌐 Starting FastAPI server..."
python main.py
