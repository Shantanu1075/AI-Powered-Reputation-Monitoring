import { Business } from "../models/Business.js";
import { Review } from "../models/Review.js";
import { AIAnalysis } from "../models/AIAnalysis.js";
import { aggregateReviews } from "./aggregatorService.js";
import { analyzeReviews, analyzeReviewsBatch } from "./aiService.js";
import { generateRecommendations } from "./recommendationService.js";
import mongoose from "mongoose";
import crypto from "crypto";

const CACHE_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours. Set to 0 during development to always re-fetch. Set to 24h+ for production.
const CACHE_VERSION = 5; // Increment to invalidate old cache (v5: Smart analysis fallback)

// In-memory cache for demo mode
const inMemoryCache = new Map();

export const getBusinessReviewResponse = async ({ name, location, maxReviews = 100 }) => {
  const normalizedName = name.trim();
  const normalizedLocation = location.trim();
  const cacheKey = crypto.createHash('sha256').update(CACHE_VERSION + normalizedName + normalizedLocation).digest('hex');

  // Check if MongoDB is connected
  const isMongoConnected = mongoose.connection.readyState === 1;

  if (!isMongoConnected) {
    // Demo mode: use in-memory cache
    if (inMemoryCache.has(cacheKey)) {
      const cached = inMemoryCache.get(cacheKey);
      const now = Date.now();
      if (now - cached.timestamp < CACHE_TTL_MS) {
        console.log("📌 Using in-memory cache (demo mode)");
        return {
          business: { name: normalizedName, location: normalizedLocation, lastFetchedAt: new Date(cached.timestamp) },
          reviews: cached.reviews,
          aiInsights: cached.aiInsights,
          cacheHit: true,
        };
      }
    }

    const { reviews, errors } = await aggregateReviews({ businessName: normalizedName, location: normalizedLocation, maxReviews });
    const analysisResults = await analyzeReviews({ name: normalizedName, location: normalizedLocation }, reviews);

    const result = {
      business: { name: normalizedName, location: normalizedLocation, lastFetchedAt: new Date() },
      reviews,
      aiInsights: analysisResults,
      cacheHit: false,
      errors,
    };

    inMemoryCache.set(cacheKey, {
      reviews,
      aiInsights: analysisResults,
      timestamp: Date.now(),
    });

    return result;
  }

  // Database mode
  let business = await Business.findOne({
    name: normalizedName,
    location: normalizedLocation,
  });

  const now = new Date();
  const cacheIsFresh = business && business.lastFetchedAt && now - business.lastFetchedAt < CACHE_TTL_MS;

  if (cacheIsFresh) {
    const reviews = await Review.find({ businessId: business._id }).lean();
    const aiInsights = await AIAnalysis.findOne({ businessId: business._id, reviewId: null }).lean();

    return {
      business,
      reviews,
      aiInsights,
      cacheHit: true,
    };
  }

  const { reviews, errors } = await aggregateReviews({ businessName: normalizedName, location: normalizedLocation, maxReviews });

  if (!business) {
    business = await Business.create({
      name: normalizedName,
      location: normalizedLocation,
      lastFetchedAt: now,
    });
  } else {
    business.lastFetchedAt = now;
    await business.save();
  }

  await Review.deleteMany({ businessId: business._id });
  await AIAnalysis.deleteMany({ businessId: business._id });

  const reviewsToInsert = reviews.map((review) => ({
    businessId: business._id,
    ...review,
  }));

  const insertedReviews = await Review.insertMany(reviewsToInsert);

  // Step 1: Aggregate analysis
  const analysisResults = await analyzeReviews({ name: normalizedName, location: normalizedLocation }, insertedReviews);

  // Step 2: Batch review enrichment
  const reviewEnrichment = await analyzeReviewsBatch(insertedReviews);

  // Step 3: Refine recommendations
  const refinedRecommendations = await generateRecommendations(analysisResults);
  analysisResults.recommendations = refinedRecommendations;

  // Save aggregate analysis
  await AIAnalysis.create({
    businessId: business._id,
    reviewId: null,
    sentiment: analysisResults.sentiment,
    sentiment_score: analysisResults.sentiment_score,
    key_themes: analysisResults.key_themes,
    positives: analysisResults.positives,
    negatives: analysisResults.negatives,
    summary: analysisResults.summary,
    positive_summary: analysisResults.positive_summary,
    negative_summary: analysisResults.negative_summary,
    neutral_summary: analysisResults.neutral_summary,
    top_complaints: analysisResults.top_complaints,
    top_compliments: analysisResults.top_compliments,
    recommendations: analysisResults.recommendations,
  });

  // Attach enriched data to reviews
  const enrichedReviews = insertedReviews.map((review, index) => {
    const enrichment = reviewEnrichment[index] || {};
    return {
      ...review.toObject ? review.toObject() : review,
      sentiment: enrichment.sentiment || "neutral",
      emotion: enrichment.emotion || "",
      key_topics: enrichment.key_topics || [],
      priority: enrichment.priority || "medium",
      suggested_response: enrichment.suggested_response || "",
    };
  });

  return {
    business,
    reviews: enrichedReviews,
    aiInsights: analysisResults,
    cacheHit: false,
    errors,
  };
};
