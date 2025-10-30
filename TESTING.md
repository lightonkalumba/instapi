# InstAPI Testing Guide

Complete guide to test all features of InstAPI.

## Pre-Testing Setup

### 1. Get Your API Keys

**Anthropic Claude API Key:**
1. Go to https://console.anthropic.com/
2. Sign up/login
3. Click "Get API Keys" or go to Settings → API Keys
4. Click "Create Key"
5. Copy the key (starts with `sk-ant-`)

**Modal Setup:**
```bash
# Install Modal CLI (included in requirements.txt)
cd backend
source venv/bin/activate
modal setup
```
- This opens your browser
- Login/sign up to Modal
- Authorize the CLI
- Modal tokens are automatically configured

### 2. Configure Environment

```bash
cd backend
cp .env.example .env
nano .env  # or use any text editor
```

Add your keys:
```env
ANTHROPIC_API_KEY=sk-ant-your-actual-key-here
MODAL_TOKEN_ID=ak-your-modal-id  # (optional - modal setup handles this)
MODAL_TOKEN_SECRET=as-your-modal-secret  # (optional)
PORT=8000
HOST=0.0.0.0
```

## Testing Strategy

### Level 1: Component Testing (No API Keys Needed)

#### Test 1: Verify Python Setup
```bash
cd backend
python3 --version  # Should be 3.9+
python3 -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

**Expected:** All packages install without errors.

#### Test 2: Verify Node Setup
```bash
cd frontend
node --version  # Should be 18+
npm --version
npm install
```

**Expected:** Dependencies install successfully.

#### Test 3: Backend Imports
```bash
cd backend
source venv/bin/activate
python -c "import fastapi, anthropic, modal; print('✅ All imports successful')"
```

**Expected:** `✅ All imports successful`

### Level 2: Backend API Testing (Needs API Keys)

#### Test 4: Start Backend Server
```bash
cd backend
source venv/bin/activate
python main.py
```

**Expected Output:**
```
🚀 Starting InstAPI server on 0.0.0.0:8000
📚 API docs available at http://0.0.0.0:8000/docs
INFO:     Started server process [xxxxx]
INFO:     Waiting for application startup.
INFO:     Application startup complete.
INFO:     Uvicorn running on http://0.0.0.0:8000
```

**Test in browser:**
- Open http://localhost:8000
- Should see: `{"name":"InstAPI","version":"1.0.0","status":"running",...}`

#### Test 5: Health Check Endpoint
```bash
# In a new terminal
curl http://localhost:8000/health
```

**Expected:**
```json
{"status":"healthy","timestamp":1234567890.123}
```

#### Test 6: Examples Endpoint
```bash
curl http://localhost:8000/api/examples
```

**Expected:** JSON with 10 example API descriptions.

#### Test 7: API Documentation
Open in browser: http://localhost:8000/docs

**Expected:** Swagger UI with all endpoints listed.

### Level 3: Modal Testing (Before Full Integration)

#### Test 8: Modal Hello World
```bash
cd backend
source venv/bin/activate
modal deploy modal_hello.py
```

**Expected Output:**
```
✓ Initialized. View run at https://modal.com/apps/...
✓ Created web function hello => https://username--instapi-hello-world-hello.modal.run
✓ Created web function echo => https://username--instapi-hello-world-echo.modal.run
```

**Test the deployed endpoint:**
```bash
# Copy the URL from output and test
curl https://username--instapi-hello-world-hello.modal.run
```

**Expected:**
```json
{"message":"Hello from InstAPI on Modal!","status":"success"}
```

**✅ If this works, Modal is properly configured!**

### Level 4: Code Generation Testing (No Deployment)

#### Test 9: Test Claude Code Generation
```bash
cd backend
source venv/bin/activate
python generator.py "API that returns a random number between 1 and 100"
```

**Expected:**
```
Generated API: api-api-that-returns

--- Generated Code ---
import modal
from pydantic import BaseModel
...

--- Validation ---
Valid: True
```

**✅ If this works, Claude API is properly configured!**

### Level 5: Frontend Testing

#### Test 10: Start Frontend
```bash
cd frontend
npm run dev
```

**Expected:**
```
VITE v7.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

#### Test 11: Frontend UI
Open http://localhost:5173

**Check:**
- ✅ Header displays "InstAPI"
- ✅ Input textarea is visible
- ✅ "Generate & Deploy API" button is visible
- ✅ Examples section shows 10 example cards
- ✅ No console errors in browser DevTools

#### Test 12: Frontend-Backend Connection
With both servers running:

1. Open http://localhost:5173
2. Open browser DevTools (F12) → Network tab
3. Page should load examples automatically
4. Check Network tab for: `GET http://localhost:8000/api/examples`
5. Should return 200 OK

**✅ If this works, frontend can communicate with backend!**

### Level 6: End-to-End Testing

#### Test 13: Generate a Simple API

**With both servers running:**

1. Go to http://localhost:5173
2. Click on "UUID Generator" example (or type: "API that generates a random UUID")
3. Click "Generate & Deploy API"
4. Watch the status change:
   - ⚡ Generating Code...
   - (Code appears)
   - (If deployment works: ✅ Success!)

**Expected Timeline:**
- Code generation: 2-5 seconds
- Code appears in UI
- Deployment: 5-15 seconds (first time may be 20-30s)
- Live endpoint URLs appear

**If deployment fails:** This is common on first try. Modal might have:
- Cold start delay
- Free tier limits
- Network timeout

#### Test 14: Test Generated API

After successful generation:

1. Copy the endpoint URL
2. In the "Test Your API" section, modify the JSON
3. Click "Send Request"
4. See the response

**Or test with curl:**
```bash
curl -X POST https://your-endpoint.modal.run \
  -H "Content-Type: application/json" \
  -d '{"test": "data"}'
```

## Common Test Scenarios

### Scenario 1: Email Validator API
```
Description: "API that checks if an email is valid and returns domain information"
Test with: {"email": "test@example.com"}
Expected: Validation result with domain info
```

### Scenario 2: Temperature Converter
```
Description: "API that converts temperatures between Celsius and Fahrenheit"
Test with: {"celsius": 25}
Expected: {"fahrenheit": 77, "celsius": 25}
```

### Scenario 3: Random Quote API
```
Description: "API that returns a random inspirational quote"
Test with: {} (empty or GET request)
Expected: {"quote": "...", "author": "..."}
```

## Troubleshooting Tests

### Backend won't start
```bash
# Check if port 8000 is in use
lsof -i :8000  # Mac/Linux
netstat -ano | findstr :8000  # Windows

# Kill the process or use different port
export PORT=8001
python main.py
```

### Frontend won't start
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Modal deployment fails
```bash
# Check Modal status
modal app list

# Check logs
modal app logs instapi-hello-world

# Re-authenticate
modal setup
```

### Code generation fails
```bash
# Test API key
python -c "from anthropic import Anthropic; c = Anthropic(); print('✅ API key works')"

# Check .env file
cat backend/.env
```

### CORS errors in browser
- Make sure backend has CORS middleware (already included in main.py)
- Check backend console for errors
- Verify frontend is calling `http://localhost:8000` not `https`

## Automated Test Script

Create this test script:

```bash
#!/bin/bash
# test-instapi.sh

echo "🧪 Testing InstAPI Components"

# Test 1: Python
echo "1. Testing Python..."
python3 --version || { echo "❌ Python not found"; exit 1; }
echo "✅ Python OK"

# Test 2: Node
echo "2. Testing Node..."
node --version || { echo "❌ Node not found"; exit 1; }
echo "✅ Node OK"

# Test 3: Backend imports
echo "3. Testing backend imports..."
cd backend
source venv/bin/activate
python -c "import fastapi, anthropic, modal" || { echo "❌ Imports failed"; exit 1; }
echo "✅ Backend imports OK"

# Test 4: Frontend build
echo "4. Testing frontend..."
cd ../frontend
npm run build || { echo "❌ Frontend build failed"; exit 1; }
echo "✅ Frontend OK"

echo ""
echo "✅ All component tests passed!"
echo "📝 Next: Start servers and test end-to-end"
```

## Performance Benchmarks

Expected timing:
- **Code Generation:** 2-5 seconds
- **Deployment (first time):** 20-30 seconds
- **Deployment (subsequent):** 5-10 seconds
- **Total (first time):** 25-35 seconds
- **Total (subsequent):** 7-15 seconds

## Success Criteria

Your InstAPI is working correctly if:

✅ Backend starts without errors
✅ Frontend loads and displays UI
✅ Examples load from backend
✅ Code generation produces valid Python
✅ Modal hello world deploys successfully
✅ Full generation creates working endpoint
✅ Testing interface can call generated API
✅ Total time is under 20 seconds (after first deployment)

## What to Test Next

After basic tests work:

1. **Test all 10 examples** - Make sure each generates valid code
2. **Test custom descriptions** - Try your own API ideas
3. **Test edge cases** - Complex APIs, long descriptions
4. **Test error handling** - Invalid input, network failures
5. **Performance testing** - Time each operation
6. **Load testing** - Multiple concurrent generations

## Quick Test Checklist

- [ ] Python 3.9+ installed
- [ ] Node.js 18+ installed
- [ ] Virtual environment created
- [ ] Backend dependencies installed
- [ ] Frontend dependencies installed
- [ ] Anthropic API key obtained
- [ ] Modal CLI setup completed
- [ ] .env file configured
- [ ] Backend starts on port 8000
- [ ] Frontend starts on port 5173
- [ ] Health endpoint responds
- [ ] Examples endpoint works
- [ ] Modal hello world deploys
- [ ] Code generation works
- [ ] Frontend displays correctly
- [ ] Full end-to-end generation works
- [ ] Generated API is callable
- [ ] Test interface works

## Need Help?

If tests fail:
1. Check the error message carefully
2. Review SETUP.md for detailed instructions
3. Verify all environment variables are set
4. Check API key validity
5. Review Modal dashboard for deployment status
6. Check browser console for frontend errors
7. Check backend logs for server errors

Happy Testing! 🚀
