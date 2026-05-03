# Setup Instructions

Complete guide to setting up the AI Reputation Manager project locally and in production.

## 📋 Prerequisites

### System Requirements
- **OS**: Linux, macOS, or Windows (with WSL2)
- **Node.js**: 18.0.0 or higher
- **npm**: 9.0.0 or higher
- **MongoDB**: 4.4+ (local or cloud)
- **RAM**: Minimum 2GB (4GB recommended)
- **Disk Space**: 2GB minimum

### Verify Prerequisites

```bash
# Check Node.js
node --version          # Should show v18.0.0 or higher

# Check npm
npm --version           # Should show 9.0.0 or higher

# Check MongoDB
mongod --version        # Should show v4.4+
```

If any are missing, see installation links below.

### API Keys Required

You'll need:
1. **Google Gemini API Key**
   - Get it: https://ai.google.dev/
   - Free tier available

2. **SerpAPI Key** (for Google Maps reviews)
   - Get it: https://serpapi.com/
   - Free tier: 100 requests/month

## 🔧 Installation Guide

### Step 1: Clone & Navigate

```bash
# Clone or navigate to project
cd /home/shantanu/Desktop/Project_2

# You should see: backend/ and frontend/
ls -la
```

### Step 2: Backend Setup

```bash
cd backend

# Install dependencies
npm install

# You should see:
# - node_modules/ folder created
# - package-lock.json updated
```

### Step 3: Frontend Setup

```bash
cd ../frontend

# Install dependencies
npm install

# Verify installation
ls -la node_modules | head
```

### Step 4: Environment Configuration

#### Create Backend .env File

```bash
cd backend
cp .env.example .env    # Copy template (see .env.example in project)
```

Edit `backend/.env` and add your API keys:

```dotenv
# Google Gemini API for AI analysis
GEMINI_API_KEY=your_actual_gemini_key_here

# SerpAPI for Google Maps reviews
SERPAPI_API_KEY=your_actual_serpapi_key_here

# MongoDB connection
MONGODB_URI=mongodb://localhost:27017/reputation_manager

# Server port
PORT=5000
```

**Never commit `.env` file to version control!**

### Step 5: MongoDB Setup

#### Option A: Local MongoDB

```bash
# Create data directory
mkdir -p /tmp/mongodb

# Start MongoDB daemon
mongod --dbpath /tmp/mongodb &

# Verify connection
mongo localhost:27017
# Should show MongoDB prompt: >
# Type: exit
```

#### Option B: MongoDB Atlas (Cloud)

1. Create account: https://www.mongodb.com/cloud/atlas
2. Create free cluster
3. Get connection string
4. Update `MONGODB_URI` in `.env`:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/reputation_manager
   ```

### Step 6: Verify Installation

```bash
# Backend dependencies
cd backend && npm list --depth=0

# Frontend dependencies  
cd ../frontend && npm list --depth=0

# Should show all packages installed without errors
```

## 🚀 Running in Development

### Setup (One-time)

```bash
# Install all dependencies
cd /home/shantanu/Desktop/Project_2/backend
npm install

cd ../frontend
npm install
```

### Start Services

**In Terminal 1: Start MongoDB**
```bash
mkdir -p /tmp/mongodb
mongod --dbpath /tmp/mongodb
# Wait for: "Listening on port 27017"
```

**In Terminal 2: Start Backend**
```bash
cd /home/shantanu/Desktop/Project_2/backend
npm start

# Expected output:
# 🔑 Gemini API Key loaded: ✅ YES
# ✅ MongoDB connected
# Server running on port 5000
```

**In Terminal 3: Start Frontend**
```bash
cd /home/shantanu/Desktop/Project_2/frontend
npm run dev

# Expected output:
# ▲ Next.js 14.2.5
# - Local:        http://localhost:3000
# ✓ Ready in 2.3s
```

### Access Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Documentation**: http://localhost:5000/api/analyze (POST)

### Test Development Setup

```bash
# Test API endpoint
curl -X POST http://localhost:5000/api/analyze \
  -H 'Content-Type: application/json' \
  -d '{"name":"Starbucks","location":"Mumbai","maxReviews":10}'

# Should return JSON with reviews and analysis
```

## 📦 Running in Production

### Build Frontend

```bash
cd /home/shantanu/Desktop/Project_2/frontend

# Create optimized build
npm run build

# Output should show:
# Route (app)  Size
# ○ / (static)  12.3 kB
```

### Production Environment

Create `backend/.env.production`:

```dotenv
GEMINI_API_KEY=your_api_key
SERPAPI_API_KEY=your_api_key
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/reputation_manager
PORT=5000
NODE_ENV=production
```

### Start Production Services

**MongoDB** (via your hosting provider)
```bash
# If local: same as development
mongod --dbpath /data/mongodb
```

**Backend** (Production)
```bash
cd /home/shantanu/Desktop/Project_2/backend
NODE_ENV=production npm start

# Runs on port 5000
```

**Frontend** (Production)
```bash
cd /home/shantanu/Desktop/Project_2/frontend
npm start

# Runs on port 3000
```

### Production Deployment Checklist

- [ ] All API keys are valid and rotated
- [ ] MongoDB URI uses strong password and encryption
- [ ] SSL/HTTPS is enabled (use reverse proxy like Nginx)
- [ ] Environment variables are not in version control
- [ ] Database backups are configured
- [ ] Rate limiting is implemented on API
- [ ] CORS is properly configured
- [ ] Logs are being collected and monitored
- [ ] Error reporting is enabled (e.g., Sentry)

## 🔧 Common Setup Errors & Fixes

### Error: "Cannot find module 'express'"

**Cause**: Dependencies not installed

**Fix**:
```bash
cd backend
rm -rf node_modules package-lock.json
npm install
```

---

### Error: "MONGODB_URI is required"

**Cause**: Environment variable not set

**Fix**:
```bash
cd backend

# Check if .env exists
ls -la | grep .env

# If not found:
cp .env.example .env

# Edit and add your MONGODB_URI
nano .env
```

---

### Error: "SERPAPI_API_KEY not set"

**Cause**: Missing API key in `.env`

**Fix**:
1. Get key from: https://serpapi.com/
2. Add to `backend/.env`:
   ```
   SERPAPI_API_KEY=your_key_here
   ```
3. Restart backend: `npm start`

---

### Error: "Port 5000 already in use"

**Cause**: Another process using port 5000

**Fix**:
```bash
# Find process using port 5000
lsof -i :5000

# Kill the process (replace PID with actual process ID)
kill -9 <PID>

# Or use a different port
PORT=5001 npm start
```

---

### Error: "MongoDB connection failed"

**Cause**: MongoDB not running or URI incorrect

**Fix**:
```bash
# Check if MongoDB is running
ps aux | grep mongod

# If not running, start it:
mongod --dbpath /tmp/mongodb &

# If connection string is wrong:
# Edit backend/.env and verify MONGODB_URI
# Test connection manually:
mongo "mongodb://localhost:27017"
```

---

### Error: "Frontend can't reach backend API"

**Cause**: CORS issue or backend not running

**Fix**:
```bash
# Verify backend is running
curl http://localhost:5000

# Check CORS configuration in backend/server.js
# Should have: app.use(cors());

# Verify frontend API URL in frontend/app/lib/api.ts
# Should be: baseURL: 'http://localhost:5000'
```

---

### Error: "Gemini API returned error"

**Cause**: Invalid API key or rate limit exceeded

**Fix**:
1. Verify API key from: https://ai.google.dev/
2. Check rate limits at: https://console.cloud.google.com/
3. Fallback analysis will still run without Gemini

---

### Error: "npm ERR! code ERESOLVE"

**Cause**: Dependency resolution conflict

**Fix**:
```bash
# Force resolution
npm install --legacy-peer-deps

# Or clear cache
npm cache clean --force
npm install
```

---

## 🧹 Cleanup & Reset

### Clear All Data & Dependencies

```bash
# Backend
cd backend
rm -rf node_modules package-lock.json .env
npm install

# Frontend
cd ../frontend
rm -rf node_modules package-lock.json
npm install

# MongoDB (warning: deletes all data)
rm -rf /tmp/mongodb
mkdir -p /tmp/mongodb
```

### Clear Application Cache

```bash
# Backend in-memory cache clears automatically
# Frontend Next.js cache
cd frontend
rm -rf .next

# Browser cache: Ctrl+Shift+Del or Cmd+Shift+Delete
```

## 📝 Next Steps

1. Read [TECH_STACK.md](TECH_STACK.md) to understand technology choices
2. Check [ARCHITECTURE.md](ARCHITECTURE.md) for system design
3. Review [FEATURES.md](FEATURES.md) for available features
4. Run test suite: `bash backend/TEST_API.sh`

## 🆘 Need Help?

- Check existing GitHub issues
- Review error logs: `backend/server.log`
- Test API manually with `curl` or Postman
- Enable debug logging in `backend/server.js`

---

**Last Updated**: May 2026 | **Status**: Production Ready
