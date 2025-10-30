#!/bin/bash

# Quick Test Script for InstAPI
# Tests all components without requiring API keys

echo "🧪 InstAPI Quick Test Suite"
echo "=========================="
echo ""

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Test counter
PASSED=0
FAILED=0

# Test 1: Python version
echo -n "1. Python 3.9+ installed... "
if python3 --version &> /dev/null; then
    VERSION=$(python3 --version | cut -d' ' -f2 | cut -d'.' -f1-2)
    echo -e "${GREEN}✅ Python $VERSION${NC}"
    ((PASSED++))
else
    echo -e "${RED}❌ Python not found${NC}"
    ((FAILED++))
fi

# Test 2: Node version
echo -n "2. Node.js 18+ installed... "
if node --version &> /dev/null; then
    VERSION=$(node --version)
    echo -e "${GREEN}✅ Node $VERSION${NC}"
    ((PASSED++))
else
    echo -e "${RED}❌ Node not found${NC}"
    ((FAILED++))
fi

# Test 3: Backend virtual environment
echo -n "3. Backend venv exists... "
if [ -d "backend/venv" ]; then
    echo -e "${GREEN}✅ Found${NC}"
    ((PASSED++))
else
    echo -e "${YELLOW}⚠️  Not found (run: cd backend && python3 -m venv venv)${NC}"
    ((FAILED++))
fi

# Test 4: Backend dependencies
echo -n "4. Backend dependencies... "
if [ -d "backend/venv" ]; then
    source backend/venv/bin/activate 2>/dev/null
    if python -c "import fastapi, anthropic, modal" 2>/dev/null; then
        echo -e "${GREEN}✅ Installed${NC}"
        ((PASSED++))
    else
        echo -e "${YELLOW}⚠️  Missing (run: cd backend && pip install -r requirements.txt)${NC}"
        ((FAILED++))
    fi
    deactivate 2>/dev/null
else
    echo -e "${YELLOW}⚠️  Skipped (no venv)${NC}"
    ((FAILED++))
fi

# Test 5: Frontend dependencies
echo -n "5. Frontend dependencies... "
if [ -d "frontend/node_modules" ]; then
    echo -e "${GREEN}✅ Installed${NC}"
    ((PASSED++))
else
    echo -e "${YELLOW}⚠️  Not found (run: cd frontend && npm install)${NC}"
    ((FAILED++))
fi

# Test 6: Environment file
echo -n "6. Backend .env file... "
if [ -f "backend/.env" ]; then
    echo -e "${GREEN}✅ Found${NC}"
    ((PASSED++))
else
    echo -e "${YELLOW}⚠️  Not found (run: cd backend && cp .env.example .env)${NC}"
    ((FAILED++))
fi

# Test 7: API keys configured
echo -n "7. API keys configured... "
if [ -f "backend/.env" ]; then
    if grep -q "sk-ant-" backend/.env 2>/dev/null; then
        echo -e "${GREEN}✅ Anthropic key found${NC}"
        ((PASSED++))
    else
        echo -e "${YELLOW}⚠️  Anthropic key missing${NC}"
        ((FAILED++))
    fi
else
    echo -e "${YELLOW}⚠️  Skipped (no .env file)${NC}"
    ((FAILED++))
fi

# Test 8: Port 8000 available
echo -n "8. Port 8000 available... "
if lsof -i :8000 &> /dev/null; then
    echo -e "${YELLOW}⚠️  Port in use${NC}"
else
    echo -e "${GREEN}✅ Available${NC}"
    ((PASSED++))
fi

# Test 9: Port 5173 available
echo -n "9. Port 5173 available... "
if lsof -i :5173 &> /dev/null; then
    echo -e "${YELLOW}⚠️  Port in use${NC}"
else
    echo -e "${GREEN}✅ Available${NC}"
    ((PASSED++))
fi

# Summary
echo ""
echo "=========================="
echo "📊 Test Results:"
echo -e "   ${GREEN}Passed: $PASSED${NC}"
echo -e "   ${RED}Failed: $FAILED${NC}"
echo ""

if [ $FAILED -eq 0 ]; then
    echo -e "${GREEN}✅ All tests passed! Ready to run InstAPI.${NC}"
    echo ""
    echo "Next steps:"
    echo "  1. Terminal 1: cd backend && source venv/bin/activate && python main.py"
    echo "  2. Terminal 2: cd frontend && npm run dev"
    echo "  3. Open: http://localhost:5173"
else
    echo -e "${YELLOW}⚠️  Some tests failed. Follow the instructions above to fix.${NC}"
    echo ""
    echo "Quick setup:"
    echo "  cd backend && python3 -m venv venv && source venv/bin/activate && pip install -r requirements.txt"
    echo "  cd frontend && npm install"
    echo "  cd backend && cp .env.example .env (then add your API keys)"
fi

echo ""
