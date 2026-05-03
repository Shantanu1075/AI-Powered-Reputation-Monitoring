# AI Reputation Manager

[![Status](https://img.shields.io/badge/status-production--ready-brightgreen)]()
[![License](https://img.shields.io/badge/license-ISC-blue)]()
[![Node.js](https://img.shields.io/badge/node.js-18%2B-green)]()
[![TypeScript](https://img.shields.io/badge/typescript-5.5%2B-blue)]()

> Intelligent business reputation analysis powered by AI and Google Maps reviews

Analyze your business reputation by aggregating Google reviews and generating AI-powered insights, sentiment analysis, and actionable recommendations.

## ✨ Key Features

- 🔍 **Review Aggregation** - Automatically fetch Google Maps reviews for any business
- 🤖 **AI-Powered Analysis** - Use Gemini AI to analyze sentiment, extract themes, and identify patterns
- 📊 **Smart Metrics** - Get reputation scores, sentiment breakdown, and key themes
- 💡 **Recommendations** - Receive actionable suggestions to improve your business reputation
- ⚡ **Caching** - Optimized caching system (24-hour TTL) for faster repeat queries
- 🌐 **Modern Frontend** - Clean, responsive UI built with Next.js and Tailwind CSS

## 📋 Table of Contents

- [Quick Start](#quick-start)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Documentation](#documentation)
- [Testing](#testing)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)

## 🚀 Quick Start

### Prerequisites
- **Node.js** 18+ and npm 9+
- **MongoDB** (local or cloud instance)
- **API Keys**: SerpAPI and Google Gemini

### 1. Clone & Setup

```bash
cd /home/shantanu/Desktop/Project_2

# Backend setup
cd backend
npm install
cp .env.example .env    # Add your API keys

# Frontend setup
cd ../frontend
npm install
```

### 2. Configure Environment

Edit `backend/.env`:
```env
GEMINI_API_KEY=your_gemini_api_key
SERPAPI_API_KEY=your_serpapi_api_key
MONGODB_URI=mongodb://localhost:27017/reputation_manager
PORT=5000
```

### 3. Run in Development

```bash
# Terminal 1: Start MongoDB
mongod --dbpath /tmp/mongodb

# Terminal 2: Start Backend
cd backend
npm start

# Terminal 3: Start Frontend
cd frontend
npm run dev
```

Visit: **http://localhost:3000**

### 4. Run in Production

```bash
# Build frontend
cd frontend
npm run build
npm start    # Runs on http://localhost:3000

# Start backend (ensure NODE_ENV=production)
cd backend
NODE_ENV=production npm start
```

## 🛠 Tech Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| **Frontend** | Next.js | 14.2.5 |
| | React | 18.3.1 |
| | TypeScript | 5.5.4 |
| | Tailwind CSS | 3.4.4 |
| **Backend** | Node.js + Express | 5.2.1 |
| | MongoDB | 8.2+ |
| | Mongoose | 7.7.0 |
| **AI & APIs** | Google Gemini | 0.24.1 |
| | SerpAPI | 2.2.1 |
| **DevOps** | CORS | 2.8.6 |
| | Dotenv | 17.4.2 |

See [TECH_STACK.md](TECH_STACK.md) for detailed explanations.

## 📁 Project Structure

```
Project_2/
├── backend/
│   ├── routes/              # API route handlers
│   ├── src/
│   │   ├── config/         # Database configuration
│   │   ├── connectors/     # Review fetchers (Google, etc.)
│   │   ├── controllers/    # Business logic (Express handlers)
│   │   ├── models/         # Mongoose schemas
│   │   ├── services/       # Core services (aggregation, AI, etc.)
│   │   └── utils/          # Helper utilities
│   ├── server.js           # Express app entry point
│   └── package.json
├── frontend/
│   ├── app/
│   │   ├── components/     # React UI components
│   │   ├── lib/           # API client & utilities
│   │   ├── layout.tsx     # Root layout
│   │   └── page.tsx       # Home page
│   ├── tailwind.config.ts
│   └── package.json
└── README.md
```

## 📚 Documentation

- **[SETUP.md](SETUP.md)** - Installation and environment setup
- **[TECH_STACK.md](TECH_STACK.md)** - Technology choices and rationale
- **[ARCHITECTURE.md](ARCHITECTURE.md)** - System design and data flow
- **[FEATURES.md](FEATURES.md)** - Complete feature list
- **[STATUS.md](STATUS.md)** - What's implemented vs. mocked
- **[FUTURE_IMPROVEMENTS.md](FUTURE_IMPROVEMENTS.md)** - Roadmap and technical debt
- **[.env.example](.env.example)** - Environment variables template

## 🧪 Testing

### API Test
```bash
curl -X POST http://localhost:5000/api/analyze \
  -H 'Content-Type: application/json' \
  -d '{"name":"McDonald","location":"Bangalore"}'
```

### Run Test Suite
```bash
cd backend
bash TEST_API.sh
```

### View Integration Tests
See [backend/INTEGRATION_TEST.js](backend/INTEGRATION_TEST.js) for component verification.

## ❓ Troubleshooting

**Backend won't start?**
- Ensure MongoDB is running: `mongod --dbpath /tmp/mongodb`
- Check `.env` file is properly configured
- Verify Node version: `node --version` (should be 18+)

**API returning 500 errors?**
- Check API keys in `.env` are valid
- Verify MongoDB connection: `mongodb://localhost:27017`
- Check backend logs for detailed error messages

**Frontend not loading?**
- Clear browser cache
- Check frontend is running: `http://localhost:3000`
- Verify backend is accessible from frontend

**Reviews not fetching?**
- Verify SERPAPI_API_KEY is valid
- Check business name/location format
- Try different location spelling

## 🤝 Contributing

1. Create a feature branch: `git checkout -b feature/your-feature`
2. Make changes and test locally
3. Submit a pull request

## 📄 License

ISC

---

**Version:** 1.0.0 | **Status:** Production Ready | **Last Updated:** May 2026
