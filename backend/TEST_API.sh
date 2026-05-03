#!/bin/bash

# Test Script - AI Reputation Manager (Google Reviews Only)
# Run this after setting environment variables

echo "🚀 AI Reputation Manager - Google Reviews Testing"
echo "=================================================="
echo ""

# Check environment variables
echo "📋 Checking Environment Variables..."
if [ -z "$SERPAPI_API_KEY" ]; then
  echo "⚠️  SERPAPI_API_KEY not set"
else
  echo "✅ SERPAPI_API_KEY: Set"
fi

if [ -z "$GEMINI_API_KEY" ]; then
  echo "⚠️  GEMINI_API_KEY not set"
else
  echo "✅ GEMINI_API_KEY: Set"
fi

if [ -z "$MONGODB_URI" ]; then
  echo "⚠️  MONGODB_URI not set (will use demo mode)"
else
  echo "✅ MONGODB_URI: Set"
fi

echo ""
echo "🔍 API Endpoints to Test"
echo "========================"
echo ""

# Test 1: Basic Google Reviews
echo "Test 1: Basic Google Reviews"
echo "curl -X POST http://localhost:5000/api/analyze \\"
echo "  -H 'Content-Type: application/json' \\"
echo "  -d '{\"name\": \"Starbucks Lulu Mall\", \"location\": \"Lucknow\"}'"
echo ""

# Test 2: With max reviews limit
echo "Test 2: With max reviews limit (50)"
echo "curl -X POST http://localhost:5000/api/analyze \\"
echo "  -H 'Content-Type: application/json' \\"
echo "  -d '{\"name\": \"McDonald\", \"location\": \"Bangalore\", \"maxReviews\": 50}'"
echo ""

# Test 3: Different location
echo "Test 3: Different location (Pune)"
echo "curl -X POST http://localhost:5000/api/analyze \\"
echo "  -H 'Content-Type: application/json' \\"
echo "  -d '{\"name\": \"Dominos\", \"location\": \"Pune\"}'"
echo ""

# Test 4: Another popular chain
echo "Test 4: Another popular chain (KFC)"
echo "curl -X POST http://localhost:5000/api/analyze \\"
echo "  -H 'Content-Type: application/json' \\"
echo "  -d '{\"name\": \"KFC\", \"location\": \"Delhi\", \"maxReviews\": 100}'"
echo ""

# Test 5: Error case - Missing location
echo "Test 5: Error case - Missing location"
echo "curl -X POST http://localhost:5000/api/analyze \\"
echo "  -H 'Content-Type: application/json' \\"
echo "  -d '{\"name\": \"Starbucks\"}'"
echo "(Expected: 400 error)"
echo ""

echo "📊 Expected Response Structure"
echo "=============================="
echo ""
echo "Success Response:"
echo "{"
echo "  \"success\": true,"
echo "  \"data\": {"
echo "    \"business\": {"
echo "      \"name\": \"Starbucks Lulu Mall\","
echo "      \"location\": \"Lucknow\","
echo "      \"lastFetchedAt\": \"2026-05-02T12:00:00Z\""
echo "    },"
echo "    \"reviews\": ["
echo "      {"
echo "        \"id\": \"...\","
echo "        \"source\": \"google\",  ← Always 'google'"
echo "        \"author\": \"John Doe\","
echo "        \"rating\": 4.5,"
echo "        \"text\": \"Great coffee and service!\","
echo "        \"url\": \"https://maps.google.com/...\","
echo "        \"date\": \"2026-05-01T...\""
echo "      }"
echo "    ],"
echo "    \"analysis\": {"
echo "      \"sentiment\": \"positive\","
echo "      \"sentiment_score\": 85,"
echo "      \"key_themes\": [\"service\", \"quality\", \"ambiance\"],"
echo "      \"positives\": [\"Great service\", \"Clean premises\"],"
echo "      \"negatives\": [\"Bit crowded during peak hours\"],"
echo "      \"summary\": \"Highly rated business with excellent service...\""
echo "    },"
echo "    \"reputation\": {"
echo "      \"score\": 88,"
echo "      \"status\": \"Excellent\","
echo "      \"summary\": \"Excellent reputation\""
echo "    },"
echo "    \"dashboard_metrics\": {"
echo "      \"total_reviews\": 45,"
echo "      \"average_rating\": 4.2,"
echo "      \"reviews_fetched\": 45,"
echo "      \"reviews_analyzed_by_ai\": 45,"
echo "      \"source_breakdown\": {"
echo "        \"google\": 45  ← Google source only"
echo "      },"
echo "      \"cache_hit\": false"
echo "    }"
echo "  }"
echo "}"
echo ""

echo "✨ Key Points"
echo "============="
echo ""
echo "✅ source_breakdown will ONLY contain 'google' key"
echo "✅ All reviews have source: 'google'"
echo "✅ No TripAdvisor, Zomato, Reddit, or other sources"
echo "✅ Gemini AI analyzes sentiment and themes"
echo "✅ Reputation score computed from rating + AI sentiment + volume"
echo "✅ Results cached for 24 hours (in-memory or MongoDB)"
echo ""

echo "🔧 Troubleshooting"
echo "=================="
echo ""
echo "If 'No results found' error:"
echo "  1. Check business name spelling"
echo "  2. Verify location is correct"
echo "  3. Ensure SerpAPI key has credits"
echo ""
echo "If 'MONGODB_URI not set' warning:"
echo "  1. This is normal - running in demo mode"
echo "  2. Results cached in-memory for this session"
echo "  3. Provide MONGODB_URI to enable persistent caching"
echo ""
echo "If 'GEMINI_API_KEY missing' warning:"
echo "  1. AI analysis will use fallback heuristics"
echo "  2. Provide GEMINI_API_KEY for full AI features"
echo ""

echo "Ready to test! 🎉"
