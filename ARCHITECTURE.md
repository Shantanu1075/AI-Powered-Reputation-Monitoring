# Architecture Overview

High-level system design, data flow, and component structure of the AI Reputation Manager.

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     CLIENT LAYER                                │
├─────────────────────────────────────────────────────────────────┤
│  Frontend (Next.js 14 + React 18 + TypeScript)                 │
│  • SearchCard: Business name + location input                  │
│  • MetricsStrip: Display dashboard stats                       │
│  • ReputationRow: Show score and status                        │
│  • SentimentThemesRow: Analysis results                        │
│  • Recommendations: Suggested actions                          │
│  • ReviewsList: Individual review cards                        │
│  ↓ (HTTP POST)                                                  │
└─────────────────────────────────────────────────────────────────┘
                              ↓
        ┌───────────────────────────────────────────┐
        │      Network (HTTP/HTTPS)                 │
        │  CORS enabled for localhost:3000 → 5000  │
        └───────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│                     API LAYER (Backend)                         │
├─────────────────────────────────────────────────────────────────┤
│  Express.js Server (Port 5000)                                 │
│                                                                  │
│  ┌────────────────────────────────────────────────────────┐   │
│  │ POST /api/analyze                                      │   │
│  │ ├─ Route Handler: routes/analyze.js                   │   │
│  │ └─ Controller: analyzeController.js                   │   │
│  │    ├─ Validate input (name, location required)        │   │
│  │    ├─ Call reviewService.getBusinessReviewResponse() │   │
│  │    ├─ Compute reputation score                        │   │
│  │    ├─ Generate dashboard metrics                      │   │
│  │    └─ Return structured JSON response                 │   │
│  └────────────────────────────────────────────────────────┘   │
│                      ↓                                          │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│                  SERVICE LAYER (Business Logic)                │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  reviewService (Main Orchestrator)                            │
│  ├─ Check cache (MongoDB or in-memory)                        │
│  ├─ If cache miss:                                            │
│  │  ├─ Call aggregatorService.aggregateReviews()             │
│  │  │  └─ GoogleConnector.fetchReviews() → SerpAPI           │
│  │  ├─ Call aiService.analyzeReviews() → Gemini API          │
│  │  ├─ Call recommendationService.generateRecommendations()  │
│  │  └─ Save to MongoDB                                        │
│  └─ Return cached or new result                               │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│               CONNECTOR LAYER (External APIs)                  │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  GoogleConnector                                               │
│  ├─ Input: businessName, location, maxReviews               │
│  ├─ Query SerpAPI with fallback strategies:                  │
│  │  1. "Starbucks Lulu Mall in Lucknow" (full query)        │
│  │  2. "Starbucks Lulu Mall Lucknow" (without "in")         │
│  │  3. "Starbucks Lucknow" (brand + city only)              │
│  ├─ Extract reviews from search results                      │
│  ├─ Parse individual review pages                           │
│  └─ Return normalized review objects                         │
│                                                                  │
│  AI Service (Gemini)                                          │
│  ├─ Input: Reviews array                                     │
│  ├─ Prompt engineering for:                                  │
│  │  • Sentiment analysis                                     │
│  │  • Theme extraction                                       │
│  │  • Summary generation                                     │
│  │  • Recommendations                                        │
│  └─ Fallback: Pattern matching if API unavailable           │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│                    DATA LAYER (Persistence)                    │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  MongoDB Database                                              │
│  ├─ Collections:                                              │
│  │  ├─ businesses: Store business info                       │
│  │  │  └─ Index: (name, location) unique                     │
│  │  ├─ reviews: Store individual reviews                     │
│  │  └─ aianalysis: Store analysis results                    │
│  ├─ Schemas validated by Mongoose                            │
│  └─ Connection: mongod://localhost:27017                     │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## 📊 Data Flow Diagram

### Request Flow (Complete Journey)

```
USER ACTION
    │
    ↓
┌──────────────────────────────────────┐
│ 1. User submits form                 │
│    - Business: "McDonald"            │
│    - Location: "Bangalore"           │
│    - maxReviews: 50                  │
└──────────────────────────────────────┘
    │
    ↓
┌──────────────────────────────────────┐
│ 2. Frontend → POST /api/analyze      │
│    (axios call from React component) │
└──────────────────────────────────────┘
    │
    ↓
┌──────────────────────────────────────┐
│ 3. Backend receives request          │
│    - Routes to analyzeController     │
│    - Validates name, location        │
│    - Calls reviewService             │
└──────────────────────────────────────┘
    │
    ↓
┌──────────────────────────────────────────────┐
│ 4. reviewService.getBusinessReviewResponse() │
│    - Generate cache key from name+location   │
│    - Check MongoDB for cached result         │
└──────────────────────────────────────────────┘
    │
    ├─ CACHE HIT ──→ Return cached data
    │
    └─ CACHE MISS ──→ Continue to step 5
         │
         ↓
┌──────────────────────────────────────────────┐
│ 5. aggregatorService.aggregateReviews()      │
│    - Call GoogleConnector.fetchReviews()     │
│    - Send queries to SerpAPI                 │
│    - Parse Google Maps responses             │
│    - Return array of review objects          │
│      {id, source, author, rating, text, ... }│
└──────────────────────────────────────────────┘
    │
    ↓
┌──────────────────────────────────────────────┐
│ 6. aiService.analyzeReviews()                │
│    - Take reviews array                      │
│    - Call Gemini API with prompt             │
│    - Parse JSON response                     │
│    - Extract:                                │
│      - sentiment (positive/negative/neutral) │
│      - sentiment_score (0-100)               │
│      - key_themes ([...])                    │
│      - positives ([...])                     │
│      - negatives ([...])                     │
│      - summary (string)                      │
└──────────────────────────────────────────────┘
    │
    ↓
┌──────────────────────────────────────────────┐
│ 7. recommendationService                     │
│    .generateRecommendations()                │
│    - Generate action items based on analysis │
│    - Return: recommendations ([...])         │
└──────────────────────────────────────────────┘
    │
    ↓
┌──────────────────────────────────────────────┐
│ 8. Save to MongoDB                           │
│    - Create/update Business document         │
│    - Insert Review documents                 │
│    - Store AIAnalysis document               │
│    - Set cache TTL: 24 hours                 │
└──────────────────────────────────────────────┘
    │
    ↓
┌──────────────────────────────────────────────┐
│ 9. analyzeController computes metrics        │
│    - Calculate average rating                │
│    - Compute reputation score                │
│    - Group reviews by source                 │
│    - Package response                        │
└──────────────────────────────────────────────┘
    │
    ↓
┌──────────────────────────────────────────────┐
│ 10. Backend → HTTP 200 JSON                  │
│     {                                        │
│       success: true,                         │
│       data: {                                │
│         business: {...},                     │
│         reviews: [...],                      │
│         analysis: {...},                     │
│         reputation: {...},                   │
│         dashboard_metrics: {...}             │
│       }                                      │
│     }                                        │
└──────────────────────────────────────────────┘
    │
    ↓
┌──────────────────────────────────────────────┐
│ 11. Frontend receives response               │
│     - Parse JSON                             │
│     - Set React state                        │
│     - Stop loading spinner                   │
└──────────────────────────────────────────────┘
    │
    ↓
┌──────────────────────────────────────────────┐
│ 12. React re-renders components              │
│     - SearchCard (keeps form)                │
│     - MetricsStrip (shows stats)             │
│     - ReputationRow (score)                  │
│     - SentimentThemesRow (themes)            │
│     - ReviewsList (individual reviews)       │
│     - Recommendations (suggestions)          │
└──────────────────────────────────────────────┘
    │
    ↓
┌──────────────────────────────────────────────┐
│ 13. User sees complete analysis              │
└──────────────────────────────────────────────┘
```

---

## 📁 Folder Structure & Modules

### Backend (`/backend`)

```
backend/
├── server.js                          # Express app entry point
│   └─ Sets up middleware (CORS, JSON parser)
│   └─ Registers routes
│   └─ Starts server on PORT
│
├── routes/
│   └─ analyze.js                      # POST /api/analyze route
│       └─ Delegates to analyzeController
│
├── src/
│   ├── config/
│   │   └─ db.js                       # MongoDB connection setup
│   │       └─ Handles connection retry, demo mode
│   │
│   ├── connectors/
│   │   ├─ baseConnector.js            # Abstract base class
│   │   └─ googleConnector.js          # Google Maps reviews fetcher
│   │       └─ Uses SerpAPI for queries
│   │       └─ Multiple query strategies
│   │
│   ├── controllers/
│   │   └─ analyzeController.js        # Route handler
│   │       ├─ Input validation
│   │       ├─ Orchestration (calls services)
│   │       ├─ Reputation score calculation
│   │       └─ Response formatting
│   │
│   ├── models/
│   │   ├─ Business.js                 # MongoDB schema
│   │   │   └─ Fields: name, location, lastFetchedAt
│   │   ├─ Review.js                   # Review documents
│   │   └─ AIAnalysis.js               # Analysis results
│   │
│   ├── services/
│   │   ├─ reviewService.js            # Main orchestrator
│   │   │   ├─ Cache management
│   │   │   ├─ Service coordination
│   │   │   └─ Data persistence
│   │   ├─ aggregatorService.js        # Review fetching
│   │   │   ├─ Calls connectors
│   │   │   └─ Normalizes data
│   │   ├─ aiService.js                # AI analysis
│   │   │   ├─ Gemini API calls
│   │   │   ├─ Fallback analysis
│   │   │   └─ Smart pattern matching
│   │   └─ recommendationService.js    # Suggestions
│   │
│   └── utils/
│       └─ schema.js                   # Shared validation schemas
│
└── package.json
```

### Frontend (`/frontend`)

```
frontend/
├── app/
│   ├── page.tsx                       # Home page component
│   │   ├─ Form submission handler
│   │   ├─ State management
│   │   ├─ Error handling
│   │   └─ Component composition
│   │
│   ├── layout.tsx                     # Root layout
│   │   ├─ HTML structure
│   │   ├─ Metadata
│   │   └─ Global styles
│   │
│   ├── globals.css                    # Global styles
│   │
│   ├── lib/
│   │   ├─ api.ts                      # Axios HTTP client
│   │   │   ├─ analyzeBusiness() function
│   │   │   └─ TypeScript interfaces
│   │   └─ utils.ts                    # Utility functions
│   │       ├─ timeAgo()
│   │       └─ minutesAgo()
│   │
│   ├── components/
│   │   ├─ SearchCard.tsx              # Input form component
│   │   ├─ MetricsStrip.tsx            # Statistics display
│   │   ├─ ReputationRow.tsx           # Reputation score
│   │   ├─ SentimentThemesRow.tsx      # Themes & sentiment
│   │   ├─ ComplimentsComplaintsRow.tsx # Positives/negatives
│   │   ├─ Recommendations.tsx         # Suggested actions
│   │   ├─ ReviewsList.tsx             # Individual reviews
│   │   └─ SkeletonLoader.tsx          # Loading animation
│   │
│   └── styles/
│       └─ (Tailwind CSS classes in components)
│
├── tailwind.config.ts                 # Tailwind configuration
├── tsconfig.json                      # TypeScript config
├── next.config.mjs                    # Next.js config
└── package.json
```

---

## 🔄 Module Interactions

### Service Coordination

```
analyzeController
    │
    ├─ calls → reviewService.getBusinessReviewResponse()
    │              │
    │              ├─ checks → MongoDB cache
    │              │
    │              ├─ calls → aggregatorService.aggregateReviews()
    │              │              │
    │              │              └─ calls → GoogleConnector.fetchReviews()
    │              │
    │              ├─ calls → aiService.analyzeReviews()
    │              │              │
    │              │              └─ calls → Gemini API
    │              │
    │              ├─ calls → recommendationService.generateRecommendations()
    │              │
    │              └─ saves → MongoDB (Business, Review, AIAnalysis)
    │
    ├─ computes → reputation score
    ├─ computes → dashboard metrics
    └─ returns → JSON response
```

---

## 📊 Data Models

### Business Document (MongoDB)

```javascript
{
  _id: ObjectId,
  name: "McDonald",
  location: "Bangalore",
  lastFetchedAt: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Review Document

```javascript
{
  _id: ObjectId,
  businessId: ObjectId,
  id: "unique_google_id",
  source: "google",
  author: "John Doe",
  rating: 4,
  text: "Great food...",
  url: "google.com/...",
  date: Date,
  sentiment: "positive",
  emotion: "joy",
  key_topics: ["service", "food"],
  priority: "high",
  suggested_response: "Thank you..."
}
```

### AIAnalysis Document

```javascript
{
  _id: ObjectId,
  businessId: ObjectId,
  sentiment: "positive",
  sentiment_score: 85,
  key_themes: ["Service", "Food Quality"],
  positives: ["Fast service", "Polite staff"],
  negatives: ["Parking issues"],
  summary: "Overall positive...",
  recommendations: ["Improve parking"],
  createdAt: Date
}
```

---

## 🔐 Design Patterns Used

### 1. **MVC Pattern**
- **Model**: Mongoose schemas (Business, Review, AIAnalysis)
- **View**: React components (Frontend)
- **Controller**: analyzeController (Request handler)

### 2. **Repository Pattern**
- Services encapsulate database access
- reviewService acts as data access layer

### 3. **Adapter/Connector Pattern**
- BaseConnector abstract class
- GoogleConnector implements specific behavior
- Easy to add more connectors (FacebookConnector, etc.)

### 4. **Caching Pattern**
- Cache layer between controller and services
- TTL-based invalidation
- Fallback to in-memory if no MongoDB

### 5. **Fallback/Graceful Degradation**
- If Gemini API fails → Use pattern matching
- If specific query fails → Try alternative queries
- If MongoDB unavailable → Demo mode

### 6. **Dependency Injection**
- Services receive dependencies as parameters
- Easier testing and mocking

---

## 🌐 External Dependencies & Integrations

### Google Maps Reviews (via SerpAPI)

```
1. Build query: "McDonald Bangalore"
2. Hit SerpAPI endpoint: https://serpapi.com/search.json
3. Get local_results with place data
4. Fetch individual place: /place endpoint
5. Extract reviews from HTML
6. Normalize and return
```

### Google Gemini AI

```
1. Format reviews into prompt
2. Send to Gemini API with system prompt
3. Request JSON response format
4. Parse sentiment, themes, recommendations
5. Fallback to pattern matching if error
```

---

## ⚡ Performance Optimizations

1. **Caching**
   - 24-hour TTL prevents redundant API calls
   - In-memory cache for demo mode
   - CACHE_VERSION for easy invalidation

2. **Batch Processing**
   - Fetch up to 50 reviews in one Gemini call
   - Single database query per analysis

3. **Query Fallbacks**
   - Try 3 query strategies before failing
   - Maximizes Google Maps search success

4. **Connection Pooling**
   - MongoDB connection pool (default 100)
   - Axios HTTP agent pooling
   - SerpAPI connection reuse

5. **Frontend Optimization**
   - Next.js automatic code splitting
   - Tailwind CSS purging (production)
   - React.memo for components
   - Skeleton loaders for perceived performance

---

## 🔄 Scalability Considerations

### Current State
- Single Node.js process
- Single MongoDB instance
- In-memory cache per process

### For Scale-Up
- **Horizontal**: Load balancer + multiple Node instances
- **Caching**: Introduce Redis for distributed cache
- **Database**: MongoDB replica set or sharding
- **Queue**: Bull or RabbitMQ for async processing
- **CDN**: Cloudflare or CloudFront for frontend

---

**Last Updated**: May 2026 | **Status**: Current architecture production-ready for single-instance deployment
