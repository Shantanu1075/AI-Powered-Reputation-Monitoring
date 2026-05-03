import { getBusinessReviewResponse } from "../services/reviewService.js";

const computeReputation = (reviews, aiInsights, averageRating) => {
  if (!reviews || reviews.length === 0) {
    return {
      score: 0,
      status: "No Data",
      summary: "No reviews available to assess reputation."
    };
  }

  const sentimentScore = aiInsights?.sentiment_score || 50;
  const reviewVolumeScore = Math.min(reviews.length / 10, 1) * 100; // Cap at 100 for 10+ reviews

  const reputationScore = (
    averageRating * 10 * 0.4 + // Rating out of 5, scale to 40 points
    sentimentScore * 0.4 +     // 40 points
    reviewVolumeScore * 0.2    // 20 points
  );

  const score = Math.round(reputationScore);

  let status;
  if (score >= 80) status = "Excellent";
  else if (score >= 60) status = "Good";
  else if (score >= 40) status = "Average";
  else status = "Poor";

  const summary = aiInsights?.summary || "Reputation analysis completed.";

  return {
    score,
    status,
    summary
  };
};

export const analyzeController = async (req, res) => {
  try {
    let { name, location, businessName, maxReviews } = req.body;

    // Require explicit name and location (do not auto-split businessName)
    if (!name && businessName && !location) {
      return res.status(400).json({
        success: false,
        error: "Please provide 'name' and 'location' as separate fields. Example: { name: 'Pizza Hut', location: 'New York' }"
      });
    }

    if (!name || !location) {
      return res.status(400).json({
        success: false,
        error: "Business name and location are required. Use {name, location} or {businessName: 'Name Location'}",
      });
    }

    // Parse and validate maxReviews parameter
    const maxReviewsRequested = maxReviews ? Math.min(parseInt(maxReviews), 100) : 50;

    const result = await getBusinessReviewResponse({ name, location, maxReviews: maxReviewsRequested });

    const totalReviews = result.reviews.length;
    const averageRating = totalReviews
      ? result.reviews.reduce((sum, item) => sum + (item.rating ?? 0), 0) / totalReviews
      : 0;

    const sourceBreakdown = result.reviews.reduce((acc, review) => {
      acc[review.source] = (acc[review.source] || 0) + 1;
      return acc;
    }, {});

    // Compute reputation score
    const reputation = computeReputation(result.reviews, result.aiInsights, averageRating);

    return res.json({
      success: true,
      data: {
        business: {
          name,
          location,
          lastFetchedAt: result.business.lastFetchedAt,
        },
        reviews: result.reviews,
        analysis: result.aiInsights,
        reputation,
        dashboard_metrics: {
          total_reviews: totalReviews,
          average_rating: parseFloat(averageRating.toFixed(1)),
          reviews_fetched: totalReviews,
          reviews_analyzed_by_ai: Math.min(totalReviews, 50),
          source_breakdown: sourceBreakdown,
          cache_hit: result.cacheHit,
        },
        connector_errors: result.errors || [],
      },
    });
  } catch (error) {
    console.error("Analyze controller error:", error.message);
    return res.status(500).json({ success: false, error: "Failed to analyze reviews" });
  }
};
