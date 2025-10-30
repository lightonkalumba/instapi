# InstAPI - Quick Start Guide

Get InstAPI running in 5 minutes!

## Step 1: Install Prerequisites

- Python 3.9+ → https://python.org
- Node.js 18+ → https://nodejs.org
- Get API Keys:
  - Claude: https://console.anthropic.com/
  - Modal: https://modal.com (run `modal setup`)

## Step 2: Backend Setup

```bash
cd backend

# Setup virtual environment
python3 -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install packages
pip install -r requirements.txt

# Configure environment
cp .env.example .env
# Edit .env and add your API keys

# Setup Modal
modal setup
```

## Step 3: Frontend Setup

```bash
cd frontend

# Install packages
npm install
```

## Step 4: Run Both Servers

**Terminal 1 (Backend):**
```bash
cd backend
source venv/bin/activate
python main.py
```
Backend: http://localhost:8000

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```
Frontend: http://localhost:5173

## Step 5: Test It!

1. Open http://localhost:5173
2. Click on an example or type your own API description
3. Click "Generate & Deploy API"
4. Wait ~10 seconds
5. Get a live API endpoint!

## Environment Variables Needed

**backend/.env:**
```env
ANTHROPIC_API_KEY=sk-ant-your-key-here
MODAL_TOKEN_ID=ak-your-token-here
MODAL_TOKEN_SECRET=as-your-secret-here
```

## Quick Test

Test Modal deployment:
```bash
cd backend
modal deploy modal_hello.py
```

## Troubleshooting

**Backend won't start?**
- Activate virtual environment: `source venv/bin/activate`
- Check .env file has API keys

**Frontend can't connect?**
- Make sure backend is running on port 8000
- Check console for errors

**Modal auth failed?**
- Run: `modal setup`
- Follow the authentication flow

## That's It!

You're ready to generate APIs! Check SETUP.md for detailed docs.
