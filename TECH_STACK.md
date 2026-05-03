# Technology Stack

Complete breakdown of all technologies used in the AI Reputation Manager project, with reasoning and versions.

## 📊 Overview

| Category | Technology | Version | Purpose |
|----------|-----------|---------|---------|
| **Frontend** | Next.js | 14.2.5 | Full-stack React framework |
| | React | 18.3.1 | UI component library |
| | TypeScript | 5.5.4 | Type-safe JavaScript |
| | Tailwind CSS | 3.4.4 | Utility-first styling |
| **Backend** | Express.js | 5.2.1 | REST API framework |
| | Node.js | 18+ | JavaScript runtime |
| **Database** | MongoDB | 8.2+ | NoSQL document database |
| | Mongoose | 7.7.0 | MongoDB ODM |
| **AI/APIs** | Google Gemini | 0.24.1 | AI analysis engine |
| | SerpAPI | 2.2.1 | Google Maps reviews scraper |
| **DevOps** | CORS | 2.8.6 | Cross-origin requests |
| | Dotenv | 17.4.2 | Environment configuration |
| | Axios | 1.15.2 | HTTP client |

---

## 🎨 Frontend Stack

### Next.js 14.2.5
- **Why?**
  - Server-Side Rendering (SSR) for better SEO
  - Built-in optimization (image, font, bundle)
  - Full-stack capabilities (API routes)
  - Zero-config setup
  - Excellent TypeScript support
- **Usage**: Complete web application framework
- **Alternatives Considered**: React + Vite (too complex for this project), Nuxt (Vue-based)

### React 18.3.1
- **Why?**
  - Industry standard UI library
  - Large ecosystem and community support
  - Concurrent features for better performance
  - Hooks for cleaner state management
- **Usage**: Building reusable UI components
- **Alternatives**: Vue.js, Svelte

### TypeScript 5.5.4
- **Why?**
  - Prevents bugs through type checking
  - Better IDE autocomplete
  - Self-documenting code
  - Improved developer experience
- **Usage**: Type-safe component and API interfaces
- **Config**: `frontend/tsconfig.json`

### Tailwind CSS 3.4.4
- **Why?**
  - Utility-first approach = faster styling
  - Responsive design built-in
  - Smaller CSS bundle vs traditional CSS
  - Excellent documentation
  - Great theme customization
- **Usage**: All styling in components
- **Config**: `frontend/tailwind.config.ts`
- **Alternatives Considered**: Material-UI (heavy), Bootstrap (less utility-focused)

### PostCSS & Autoprefixer
- **Why**: Transforms CSS for browser compatibility
- **Usage**: Processes Tailwind CSS into production CSS

### ESLint & TypeScript ESLint
- **Why**: Code quality and consistency
- **Usage**: Linting during development (`npm run lint`)

---

## 🖥️ Backend Stack

### Node.js 18+
- **Why?**
  - JavaScript across full stack (shared types)
  - Excellent async/await performance
  - Large npm ecosystem
  - Non-blocking I/O for API handling
- **Usage**: Server runtime environment
- **Installation**: From nodejs.org or nvm

### Express.js 5.2.1
- **Why?**
  - Lightweight and flexible REST API framework
  - Mature ecosystem (middleware, plugins)
  - Minimal learning curve
  - Fast performance
- **Usage**: HTTP server and route handling
- **Route Structure**:
  ```
  POST /api/analyze → analyzeController
  ```
- **Alternatives Considered**: Fastify (slightly faster but less ecosystem), Koa (more modern but smaller community)

### ES Modules (type: "module" in package.json)
- **Why?**
  - Modern JavaScript standard
  - Better tree-shaking for code splitting
  - Matches frontend module system
- **Usage**: All backend files use `import/export` syntax

---

## 💾 Database Stack

### MongoDB 8.2+
- **Why?**
  - Flexible schema (perfect for AI-generated analysis data)
  - JSON-like documents match JavaScript objects
  - Horizontal scalability
  - Atlas cloud option for easy deployment
  - No complex migrations needed
- **Usage**: Stores businesses, reviews, analysis results
- **Collections**:
  - `businesses`: Business info and fetch timestamps
  - `reviews`: Raw Google reviews
  - `aianalysis`: Sentiment and theme analysis
- **Alternatives Considered**: PostgreSQL (overkill for this schema), Firebase (vendor lock-in)

### Mongoose 7.7.0
- **Why?**
  - Schema validation for MongoDB
  - Automatic indexing
  - Relationships support
  - Query builder with chainable methods
- **Usage**: Models in `backend/src/models/`
  - `Business.js` - Business information
  - `Review.js` - Individual reviews
  - `AIAnalysis.js` - AI-generated insights

---

## 🤖 AI & External APIs

### Google Gemini API (@google/generative-ai 0.24.1)
- **Why?**
  - Free tier with high rate limits
  - State-of-the-art LLM performance
  - Good multilingual support
  - Native JSON output support
  - Fast response times
- **Usage**: 
  - Sentiment analysis of reviews
  - Theme and topic extraction
  - Recommendations generation
  - Summary writing
- **Integration**: `backend/src/services/aiService.js`
- **Fallback**: If Gemini unavailable, uses pattern matching on review text
- **Alternatives**: OpenAI GPT-4 (paid, faster), Anthropic Claude (more expensive)

### SerpAPI (serpapi package 2.2.1)
- **Why?**
  - Easy access to Google Maps reviews
  - No complex web scraping needed
  - Handles pagination automatically
  - Reliable and maintained
- **Usage**:
  - Fetch reviews from Google Maps
  - Multi-query fallback for better results
  - Extract reviewer info, ratings, dates
- **Integration**: `backend/src/connectors/googleConnector.js`
- **Alternatives**: Selenium (slow, complex), Google Places API (requires detailed setup)

---

## 🔌 Utility Libraries

### Axios 1.15.2
- **Why?**
  - Simpler API than fetch
  - Request/response interceptors
  - Timeout handling
  - Works in Node.js and browser
- **Usage**: HTTP requests to external APIs (SerpAPI, Gemini)
- **Where**: `backend/src/connectors/`, `frontend/app/lib/api.ts`

### CORS (cors 2.8.6)
- **Why?**
  - Prevents "blocked by browser" errors
  - Allows frontend (port 3000) to call backend (port 5000)
  - Standard middleware for Express
- **Usage**: `app.use(cors())` in `backend/server.js`

### Dotenv (dotenv 17.4.2)
- **Why?**
  - Loads .env file into process.env
  - Never commit secrets to version control
  - Different configs per environment
- **Usage**: 
  - Load at very start: `import "dotenv/config"`
  - Read with: `process.env.GEMINI_API_KEY`
- **Config Files**:
  - `.env` - Local (git ignored)
  - `.env.example` - Template (committed)

### Crypto (built-in Node.js)
- **Why?**
  - Generate cache keys from business name/location
  - Built into Node.js (no dependency)
- **Usage**: `crypto.createHash('sha256')` in `backend/src/services/reviewService.js`

---

## 📦 Development Tools

### ESLint
- **Purpose**: Code linting and style enforcement
- **Config**: `.eslintrc` (from Next.js template)
- **Command**: `npm run lint`

### TypeScript Compiler
- **Purpose**: Compile/check TypeScript before runtime
- **Config**: `tsconfig.json`

### Node Package Manager (npm 9+)
- **Purpose**: Dependency management
- **Lock file**: `package-lock.json` for reproducible installs

---

## 🏗️ Architecture Decisions

### Why Not Use X Instead?

| Decision | Alternative | Reason Not Used |
|----------|-------------|-----------------|
| Next.js | React + Vite | More setup, no SSR |
| TypeScript | Plain JavaScript | Better type safety |
| Mongoose | Raw MongoDB driver | Less boilerplate |
| Express | Fastify | Express more established |
| Gemini API | OpenAI GPT-4 | Free tier, no credit card needed |
| SerpAPI | Selenium scraping | More reliable, easier maintenance |
| MongoDB | PostgreSQL | Flexible schema for AI data |

### Performance Considerations

1. **Caching Layer**
   - 24-hour TTL prevents redundant API calls
   - In-memory cache for demo mode
   - MongoDB persistence for production

2. **API Rate Limiting**
   - SerpAPI: 100/month free or 3000/month paid
   - Gemini: 15 requests/minute free

3. **Review Batch Processing**
   - Fetches up to 50 reviews at once
   - Analyzes all reviews in single Gemini call

---

## 📈 Scalability & Future Tech

### Current Limitations
- Single Node.js process (no clustering)
- In-memory cache not shared across instances
- MongoDB default connection pooling

### Future Improvements
- Redis for distributed caching
- Message queue (RabbitMQ, Bull) for async processing
- GraphQL for more flexible API queries
- Docker containerization
- Kubernetes orchestration
- CDN for frontend assets

---

## 🔐 Security

### Current Implementation
- Environment variables for secrets
- CORS enabled for trusted origins
- Input validation in controllers
- Mongoose schema validation

### Recommended Additions
- Rate limiting middleware
- Authentication (JWT)
- Request logging
- SQL injection protection (via Mongoose)
- DDoS protection

---

## 📱 Browser & Environment Support

| Browser | Support |
|---------|---------|
| Chrome/Edge | Latest 2 versions |
| Firefox | Latest 2 versions |
| Safari | Latest 2 versions |
| Mobile | iOS Safari, Chrome Mobile |

### Node.js Versions
- **Minimum**: 18.0.0
- **Recommended**: 20.0.0+
- **LTS**: 20.x recommended for production

---

## 📊 Dependency Graph

```
Frontend Dependencies:
  next 14.2.5
    ├── react 18.3.1
    ├── react-dom 18.3.1
    └── typescript 5.5.4
  tailwindcss 3.4.4
    ├── postcss 8.4.39
    └── autoprefixer 10.4.19
  axios 1.5.0

Backend Dependencies:
  express 5.2.1
  mongoose 7.7.0
    └── mongodb (built-in)
  @google/generative-ai 0.24.1
  serpapi 2.2.1
  axios 1.15.2
  cors 2.8.6
  dotenv 17.4.2
```

---

## ✅ Tech Stack Summary

✅ **Modern**: Latest stable versions of all major libraries
✅ **Proven**: Production-ready tools with large communities
✅ **Type-Safe**: TypeScript throughout for reliability
✅ **Performant**: Optimized for fast load times and API response
✅ **Scalable**: Can handle growth with proper DevOps setup
✅ **Maintainable**: Clear separation of concerns, well-documented code

---

**Last Updated**: May 2026 | **Maintained by**: Development Team
