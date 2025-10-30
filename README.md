# InstAPI

**Generate and deploy APIs from natural language in under 15 seconds**

## Overview

InstAPI is a web application that takes natural language descriptions of APIs and automatically generates, deploys, and returns working API endpoints using Claude AI and Modal.

## Features

- 🚀 **Fast Generation**: From description to working endpoint in <15 seconds
- 🤖 **AI-Powered**: Uses Claude API to generate FastAPI code
- ☁️ **Serverless Deploy**: Automatic deployment to Modal
- 📚 **Auto Documentation**: Every API comes with auto-generated docs
- 🧪 **Built-in Testing**: Test APIs immediately in the UI

## Tech Stack

- **Frontend**: React (Vite) + Tailwind CSS
- **Backend**: Python with Claude API
- **Deployment**: Modal (serverless platform)
- **API Framework**: FastAPI

## Project Structure

```
instapi/
├── backend/          # Python backend + Modal integration
│   ├── main.py      # FastAPI server for generation
│   ├── generator.py # Claude API integration
│   ├── deployer.py  # Modal deployment logic
│   └── requirements.txt
├── frontend/        # React frontend
│   ├── src/
│   ├── public/
│   └── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Python 3.9+
- Node.js 18+
- Modal account (https://modal.com)
- Claude API key (https://anthropic.com)

### Backend Setup

```bash
cd backend
pip install -r requirements.txt
export ANTHROPIC_API_KEY=your_key_here
export MODAL_TOKEN_ID=your_modal_token_id
export MODAL_TOKEN_SECRET=your_modal_token_secret
python main.py
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

## Development Phases

- [x] Phase 1: Modal setup + hello world endpoint
- [ ] Phase 2: Claude API integration
- [ ] Phase 3: Dynamic Modal deployment
- [ ] Phase 4: React frontend
- [ ] Phase 5: Testing interface
- [ ] Phase 6: Pre-tested examples

## Success Criteria

✅ Takes <15 seconds from description to working endpoint
✅ Works for at least 10 different API types reliably
✅ Clean UI that makes the "magic" clear
✅ Demo-ready with guaranteed working examples

## License

MIT
