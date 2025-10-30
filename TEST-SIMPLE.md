# Simple Testing Guide - Start Here! 🚀

## Step 1: Run the Quick Test (30 seconds)

```bash
./test-quick.sh
```

This checks if everything is ready. You should see what's missing.

## Step 2: Setup Backend (2 minutes)

```bash
cd backend

# Create virtual environment
python3 -m venv venv

# Activate it
source venv/bin/activate

# Install packages
pip install -r requirements.txt

# Create config file
cp .env.example .env
```

Now edit `.env` file and add your keys:
```bash
nano .env  # or use any text editor
```

**Get your keys:**
- **Claude API**: https://console.anthropic.com/ → API Keys → Create Key
- **Modal**: Just run `modal setup` (see Step 3)

## Step 3: Setup Modal (1 minute)

```bash
# Make sure you're in backend folder with venv activated
modal setup
```

This will:
1. Open your browser
2. Ask you to login/signup to Modal (free!)
3. Automatically configure your Modal tokens

## Step 4: Test Modal Works (30 seconds)

```bash
# Still in backend folder
modal deploy modal_hello.py
```

**You should see:**
```
✓ Created web function hello => https://[your-url].modal.run
```

**Test it:**
```bash
curl https://[your-url].modal.run
```

Should return: `{"message":"Hello from InstAPI on Modal!","status":"success"}`

✅ **If this works, Modal is ready!**

## Step 5: Test Code Generation (30 seconds)

```bash
python generator.py "API that returns a random number"
```

**You should see:**
```
Generated API: api-api-that-returns
--- Generated Code ---
[Python code here]
--- Validation ---
Valid: True
```

✅ **If this works, Claude is ready!**

## Step 6: Start Backend Server (10 seconds)

```bash
python main.py
```

**You should see:**
```
🚀 Starting InstAPI server on 0.0.0.0:8000
📚 API docs available at http://0.0.0.0:8000/docs
```

**Test it:** Open http://localhost:8000 in your browser.
Should show: `{"name":"InstAPI","version":"1.0.0","status":"running"}`

✅ **Leave this terminal running!**

## Step 7: Start Frontend (NEW TERMINAL)

Open a **new terminal window**:

```bash
cd frontend
npm run dev
```

**You should see:**
```
VITE ready in xxx ms
➜  Local:   http://localhost:5173/
```

✅ **Leave this terminal running too!**

## Step 8: Open the App! 🎉

Open your browser: **http://localhost:5173**

You should see:
- ✅ "InstAPI" header
- ✅ Text area for API description
- ✅ "Generate & Deploy API" button
- ✅ 10 example API cards at the bottom

## Step 9: Generate Your First API! (15 seconds)

1. Click on **"Email Validator"** example (or any example)
2. Click **"Generate & Deploy API"** button
3. Watch the magic:
   - ⚡ "Generating Code..." (2-5 seconds)
   - Code appears!
   - 🚀 "Deploying to Modal..." (5-15 seconds)
   - ✅ "Success!" with live URL

## Step 10: Test Your API!

In the **"Test Your API"** section:

1. Enter some JSON: `{"email": "test@example.com"}`
2. Click **"Send Request"**
3. See the response!

Or test with curl:
```bash
curl -X POST https://your-endpoint-url.modal.run \
  -H "Content-Type: application/json" \
  -d '{"test": "data"}'
```

## Quick Troubleshooting

### "ANTHROPIC_API_KEY not found"
- Make sure you edited `backend/.env`
- Add: `ANTHROPIC_API_KEY=sk-ant-your-key-here`

### "Modal authentication failed"
- Run: `modal setup`
- Login to Modal in the browser

### "Port 8000 already in use"
- Kill the process: `lsof -i :8000` then `kill -9 [PID]`
- Or change port in `.env`: `PORT=8001`

### Frontend shows "Network Error"
- Make sure backend is running on port 8000
- Check backend terminal for errors

### First deployment takes 30+ seconds
- This is normal! Modal needs to "cold start"
- Next deployments will be faster (5-10 seconds)

## What to Test

Try these example descriptions:

1. ✅ "API that validates email addresses"
2. ✅ "API that converts Celsius to Fahrenheit"
3. ✅ "API that generates random passwords"
4. ✅ "API that returns the current timestamp"
5. ✅ "API that reverses a string"

## Success Checklist

- [ ] Modal hello world deploys successfully
- [ ] Code generation produces valid Python
- [ ] Backend starts without errors
- [ ] Frontend loads and shows UI
- [ ] Can click on examples
- [ ] Generate button works
- [ ] Code appears after generation
- [ ] Deployment completes (may take 20-30s first time)
- [ ] Endpoint URLs appear
- [ ] Can test the API in the UI
- [ ] API responds correctly

## Next Steps

Once everything works:

1. **Try all 10 examples** - See different API types
2. **Create your own** - Type custom descriptions
3. **Check the docs** - Click on generated endpoint URLs
4. **Explore the code** - See what Claude generated
5. **Share your APIs** - Copy and share the URLs

## Need More Help?

- **Detailed guide**: See `TESTING.md`
- **Setup issues**: See `SETUP.md`
- **Quick reference**: See `QUICKSTART.md`

## Common Questions

**Q: How long should it take?**
A: First time: 20-35 seconds. After: 7-15 seconds.

**Q: Is Modal free?**
A: Yes! Free tier is generous for testing.

**Q: Do I need to pay for Claude?**
A: You need an API key, but pay-per-use. Very cheap for testing (~$0.01 per generation).

**Q: Can I deploy to production?**
A: Yes! Generated APIs are production-ready on Modal.

**Q: What if deployment fails?**
A: Check Modal dashboard, retry, or try a simpler API first.

---

That's it! You're now generating APIs from natural language! 🚀
