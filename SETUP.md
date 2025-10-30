# InstAPI Setup Guide

Complete guide to set up and run InstAPI locally.

## Prerequisites

Before you begin, make sure you have:

- **Python 3.9+** installed
- **Node.js 18+** and npm installed
- **Modal account** (https://modal.com) - Free tier available
- **Anthropic API key** (https://console.anthropic.com/) - For Claude AI

## Quick Start (5 minutes)

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd instapi
```

### 2. Backend Setup

```bash
cd backend

# Create virtual environment
python3 -m venv venv

# Activate virtual environment
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env
```

**Edit `.env` file and add your API keys:**

```env
ANTHROPIC_API_KEY=sk-ant-...
MODAL_TOKEN_ID=ak-...
MODAL_TOKEN_SECRET=as-...
PORT=8000
HOST=0.0.0.0
```

**Set up Modal CLI:**

```bash
modal setup
```

Follow the prompts to authenticate with Modal. This will create your Modal credentials.

### 3. Frontend Setup

Open a new terminal:

```bash
cd frontend

# Install dependencies
npm install

# Frontend is already configured with .env file
# Default backend URL: http://localhost:8000
```

### 4. Run the Application

**Terminal 1 - Backend:**
```bash
cd backend
source venv/bin/activate
python main.py
```

Backend will start at `http://localhost:8000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

Frontend will start at `http://localhost:5173`

### 5. Access the Application

Open your browser and navigate to: **http://localhost:5173**

## Getting API Keys

### Anthropic API Key (Claude)

1. Go to https://console.anthropic.com/
2. Sign up or log in
3. Navigate to API Keys section
4. Create a new API key
5. Copy the key (starts with `sk-ant-`)

### Modal Tokens

1. Go to https://modal.com
2. Sign up for a free account
3. Run `modal setup` in your terminal
4. Follow authentication flow
5. Tokens will be automatically configured

Alternatively, get tokens manually:
1. Go to https://modal.com/settings
2. Navigate to Tokens section
3. Create new token
4. Copy Token ID (`ak-...`) and Token Secret (`as-...`)

## Testing the Hello World Example

Before running the full application, test Modal deployment:

```bash
cd backend
source venv/bin/activate
modal deploy modal_hello.py
```

You should see output like:
```
✓ Created web function hello => https://your-username--instapi-hello-world-hello.modal.run
```

Visit that URL to verify Modal is working!

## Project Structure

```
instapi/
├── backend/
│   ├── main.py              # FastAPI server
│   ├── generator.py         # Claude code generation
│   ├── deployer.py          # Modal deployment
│   ├── modal_hello.py       # Hello world test
│   ├── requirements.txt     # Python dependencies
│   ├── .env.example         # Environment template
│   ├── setup.sh            # Setup script
│   └── run.sh              # Run script
├── frontend/
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── App.jsx         # Main app
│   │   └── index.css       # Tailwind styles
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
├── README.md
└── SETUP.md (this file)
```

## API Endpoints

### Backend API (http://localhost:8000)

- `GET /` - API info
- `GET /health` - Health check
- `POST /api/generate` - Generate and deploy API
- `GET /api/deployments` - List all deployments
- `GET /api/examples` - Get example API descriptions
- `GET /docs` - Interactive API documentation (Swagger UI)

## Troubleshooting

### Backend Issues

**ImportError: No module named 'modal'**
```bash
# Make sure virtual environment is activated
source venv/bin/activate
pip install -r requirements.txt
```

**ANTHROPIC_API_KEY not found**
```bash
# Make sure .env file exists and has correct format
cat backend/.env
# Should show: ANTHROPIC_API_KEY=sk-ant-...
```

**Modal authentication failed**
```bash
# Re-run modal setup
modal setup
```

### Frontend Issues

**Cannot connect to backend**
- Make sure backend is running on port 8000
- Check `frontend/.env` has correct `VITE_API_URL`

**Tailwind styles not working**
```bash
# Reinstall dependencies
npm install
npm run dev
```

**Build errors**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Modal Deployment Issues

**Deployment timeout**
- Modal free tier has limits
- Check Modal dashboard for quota
- Deployment may take 20-30s on first run (cold start)

**Function not found error**
- Ensure generated code has proper Modal decorators
- Check Modal app name is unique

## Development Tips

### Backend Development

```bash
# Run backend with auto-reload
cd backend
source venv/bin/activate
uvicorn main:app --reload --port 8000
```

### Frontend Development

```bash
# Development server with HMR
cd frontend
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Testing API Generation Locally

You can test the generator without the UI:

```bash
cd backend
source venv/bin/activate
python generator.py "API that returns random numbers"
```

### Check Modal Deployments

```bash
# List all deployed apps
modal app list

# View logs
modal app logs <app-name>

# Stop an app
modal app stop <app-name>
```

## Next Steps

1. Try the example APIs in the UI
2. Create your own API descriptions
3. Check the auto-generated documentation at endpoint URLs
4. Monitor deployments in Modal dashboard
5. Customize the UI or add new features

## Performance Notes

- **Code Generation**: 2-5 seconds (Claude API)
- **Deployment**: 5-10 seconds (Modal deployment)
- **Total Time**: Usually 7-15 seconds
- **Cold Start**: First deployment may take 20-30s

## Production Deployment

### Backend (FastAPI)

Deploy to:
- Heroku
- Railway
- Render
- Any VPS with Python support

### Frontend (React)

Deploy to:
- Vercel (recommended)
- Netlify
- Cloudflare Pages
- GitHub Pages

### Environment Variables

Make sure to set these in production:
- `ANTHROPIC_API_KEY`
- `MODAL_TOKEN_ID`
- `MODAL_TOKEN_SECRET`
- `VITE_API_URL` (frontend - point to your backend URL)

## Support

For issues, questions, or contributions:
1. Check this documentation
2. Review example code
3. Check Modal documentation: https://modal.com/docs
4. Check Anthropic documentation: https://docs.anthropic.com

## License

MIT License - See LICENSE file for details
