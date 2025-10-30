# Common Issues & Solutions

## Issue 1: Tailwind CSS PostCSS Error

**Error Message:**
```
It looks like you're trying to use `tailwindcss` directly as a PostCSS plugin.
The PostCSS plugin has moved to a separate package...
```

**Cause:** Tailwind CSS v4 changed how it integrates with PostCSS.

**Solution:**
```bash
cd frontend
npm install -D @tailwindcss/postcss
```

Then update `postcss.config.js`:
```javascript
export default {
  plugins: {
    '@tailwindcss/postcss': {},  // Changed from 'tailwindcss: {}'
    autoprefixer: {},
  },
}
```

And update `src/index.css`:
```css
@import "tailwindcss";  /* Changed from @tailwind directives */

@theme {
  /* CSS variables for custom colors */
  --color-primary-500: #0ea5e9;
  /* etc. */
}
```

**Status:** ✅ FIXED in latest commit

---

## Issue 2: Port Already in Use

**Error Message:**
```
Error: listen EADDRINUSE: address already in use :::8000
```

**Solution:**

**Windows:**
```cmd
netstat -ano | findstr :8000
taskkill /PID <PID> /F
```

**Mac/Linux:**
```bash
lsof -i :8000
kill -9 <PID>
```

Or change the port:
```bash
# In backend/.env
PORT=8001
```

---

## Issue 3: Modal Authentication Failed

**Error Message:**
```
modal.exception.AuthError: Authentication failed
```

**Solution:**
```bash
cd backend
source venv/bin/activate
modal setup
```

Follow the browser prompts to authenticate.

**Alternative:** Get tokens manually:
1. Go to https://modal.com/settings
2. Create new token
3. Add to `backend/.env`:
```env
MODAL_TOKEN_ID=ak-...
MODAL_TOKEN_SECRET=as-...
```

---

## Issue 4: ANTHROPIC_API_KEY Not Found

**Error Message:**
```
ValueError: ANTHROPIC_API_KEY not found in environment variables
```

**Solution:**
1. Get your API key from https://console.anthropic.com/
2. Edit `backend/.env`:
```env
ANTHROPIC_API_KEY=sk-ant-your-actual-key-here
```
3. Restart the backend server

---

## Issue 5: Frontend Can't Connect to Backend

**Error in Browser Console:**
```
Network Error
```

**Solutions:**

1. **Check backend is running:**
   ```bash
   curl http://localhost:8000/health
   ```

2. **Check CORS settings** - Already configured in `main.py`

3. **Verify API URL in frontend:**
   Check `frontend/.env`:
   ```env
   VITE_API_URL=http://localhost:8000
   ```

4. **Restart both servers**

---

## Issue 6: Modal Deployment Timeout

**Error:**
```
Deployment timeout (>30s)
```

**Causes:**
- First deployment (cold start) - Normal!
- Modal free tier limits
- Network issues

**Solutions:**
1. **Wait longer** - First deployment can take 30-45 seconds
2. **Retry** - Click generate again
3. **Check Modal dashboard:** https://modal.com/apps
4. **Simplify API** - Try a simpler description first

---

## Issue 7: npm install Fails

**Error:**
```
npm ERR! code ERESOLVE
```

**Solution:**
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

---

## Issue 8: Python Import Errors

**Error:**
```
ModuleNotFoundError: No module named 'fastapi'
```

**Solution:**
```bash
cd backend
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

**Verify:**
```bash
python -c "import fastapi, anthropic, modal; print('All OK!')"
```

---

## Issue 9: Generated Code Has Syntax Errors

**Symptom:** Validation shows "Syntax error" or "Missing required components"

**Solutions:**
1. **Retry generation** - AI can make mistakes
2. **Simplify description** - Be more specific
3. **Check examples** - Use pre-tested examples first
4. **View generated code** - Check what was generated

---

## Issue 10: Vite Build Errors

**Error:**
```
Failed to resolve import
```

**Solution:**
```bash
cd frontend
npm install
npm run dev
```

If still failing:
```bash
rm -rf node_modules .vite
npm install
npm run dev
```

---

## Issue 11: Dark Mode Not Working

**Cause:** System dark mode preference

**Solution:**
The app respects system dark mode. To test:
- **Mac:** System Preferences → General → Appearance
- **Windows:** Settings → Personalization → Colors
- **Linux:** Depends on desktop environment

---

## Issue 12: Modal "Function Not Found"

**Error when testing deployed API:**
```
404 Not Found
```

**Solutions:**
1. Wait 10-15 seconds after deployment
2. Check exact URL from output
3. Verify function is deployed:
   ```bash
   modal app list
   modal app logs <app-name>
   ```

---

## Issue 13: Claude API Rate Limit

**Error:**
```
RateLimitError: Rate limit exceeded
```

**Cause:** Too many requests to Claude API

**Solution:**
- Wait a minute and retry
- Check your Claude API usage dashboard
- Upgrade your Claude API plan if needed

---

## Issue 14: Environment Variables Not Loading

**Symptom:** Settings from `.env` not working

**Solutions:**

**Backend:**
```bash
cd backend
cat .env  # Verify file exists
source venv/bin/activate
python -c "from dotenv import load_dotenv; load_dotenv(); import os; print(os.getenv('ANTHROPIC_API_KEY'))"
```

**Frontend:**
- Environment variables must start with `VITE_`
- Restart dev server after changing `.env`
- Use `import.meta.env.VITE_API_URL`

---

## Issue 15: Windows Path Issues

**Error:**
```
'python' is not recognized
```

**Solutions:**
1. Use `python` instead of `python3` on Windows
2. Or use `py -3` if Python Launcher is installed
3. Add Python to PATH during installation

---

## Quick Diagnostic Commands

Run these to check your setup:

```bash
# Check Python
python3 --version

# Check Node
node --version

# Check backend imports
cd backend && source venv/bin/activate && python -c "import fastapi, anthropic, modal"

# Check backend server
curl http://localhost:8000/health

# Check frontend build
cd frontend && npm run build

# Check Modal auth
modal app list
```

---

## Still Having Issues?

1. **Run the quick test:**
   ```bash
   ./test-quick.sh
   ```

2. **Check logs:**
   - Backend: Look at terminal running `python main.py`
   - Frontend: Look at terminal running `npm run dev`
   - Browser: Open DevTools (F12) → Console

3. **Try the examples first:**
   - Don't start with custom APIs
   - Use the pre-tested examples
   - Verify those work first

4. **Restart everything:**
   ```bash
   # Stop both servers (Ctrl+C)
   # Then:
   cd backend && source venv/bin/activate && python main.py
   # New terminal:
   cd frontend && npm run dev
   ```

---

## Getting Help

If you're still stuck:

1. Check which step fails in `TEST-SIMPLE.md`
2. Review the full setup in `SETUP.md`
3. Check Modal dashboard for deployment logs
4. Check Anthropic dashboard for API usage
5. Look for error messages in terminal/browser console

Most issues are:
- ✅ Missing API keys (90%)
- ✅ Virtual environment not activated (5%)
- ✅ Wrong ports (3%)
- ✅ Other (2%)
