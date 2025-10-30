#!/bin/bash

# InstAPI Backend Setup Script

echo "🚀 Setting up InstAPI Backend..."

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is not installed. Please install Python 3.9 or higher."
    exit 1
fi

echo "✅ Python found: $(python3 --version)"

# Create virtual environment
echo "📦 Creating virtual environment..."
python3 -m venv venv

# Activate virtual environment
echo "🔄 Activating virtual environment..."
source venv/bin/activate

# Install dependencies
echo "📥 Installing dependencies..."
pip install --upgrade pip
pip install -r requirements.txt

# Check if .env file exists
if [ ! -f .env ]; then
    echo "📝 Creating .env file from template..."
    cp .env.example .env
    echo ""
    echo "⚠️  Please edit .env file and add your API keys:"
    echo "   - ANTHROPIC_API_KEY (from https://console.anthropic.com/)"
    echo "   - MODAL_TOKEN_ID and MODAL_TOKEN_SECRET (from https://modal.com/settings)"
    echo ""
fi

# Setup Modal
echo "🔧 Setting up Modal..."
echo "Please run: modal setup"
echo ""

echo "✅ Backend setup complete!"
echo ""
echo "To start the server:"
echo "  1. Activate virtual environment: source venv/bin/activate"
echo "  2. Run Modal setup: modal setup"
echo "  3. Add API keys to .env file"
echo "  4. Start server: python main.py"
echo ""
echo "Or simply run: ./run.sh"
