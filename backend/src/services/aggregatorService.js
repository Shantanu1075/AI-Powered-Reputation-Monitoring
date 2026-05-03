import { GoogleConnector } from "../connectors/googleConnector.js";

const activeConnectors = [
  new GoogleConnector(process.env.SERPAPI_API_KEY),
];

export const aggregateReviews = async ({ businessName, location, maxReviews = 100 }) => {
  const promises = activeConnectors.map((connector) =>
    connector.fetchReviews({ businessName, location, maxReviews })
  );

  const results = await Promise.allSettled(promises);

  const reviews = [];
  const errors = [];

  results.forEach((result, index) => {
    const source = activeConnectors[index].source;

    if (result.status === "fulfilled") {
      reviews.push(...result.value);
    } else {
      errors.push({ source, message: result.reason?.message || "Unknown error" });
      console.error(`Connector failure [${source}]:`, result.reason);
    }
  });

  // Clean and filter reviews
  const cleanedReviews = cleanReviews(reviews);
  const relevantReviews = filterRelevantReviews(cleanedReviews, businessName, location);

  console.log(`Reviews after relevance filter: ${relevantReviews.length} / ${cleanedReviews.length}`);

  // Priority-based aggregation
  const prioritizedReviews = prioritizeReviews(relevantReviews);

  return {
    reviews: dedupeAndSort(prioritizedReviews),
    errors,
  };
};

const dedupeAndSort = (reviews) => {
  const seen = new Set();

  return reviews
    .filter((review) => {
      const fingerprint = `${review.source}-${review.id}`;
      if (seen.has(fingerprint)) {
        return false;
      }
      seen.add(fingerprint);
      return true;
    })
    .sort((a, b) => new Date(b.date) - new Date(a.date));
};

const cleanReviews = (reviews) => {
  return reviews
    .filter(r => r.text && r.text.length > 5)
    .map(r => ({
      ...r,
      text: r.text.trim(),
      rating: r.rating ?? null
    }));
};

const filterRelevantReviews = (reviews, name, location) => {
  return reviews.filter(review => isRelevant(review, name, location));
};

const isRelevant = (review, name, location) => {
  // Google Maps reviews are already location-specific from Maps API
  return review.source === "google";
};

const prioritizeReviews = (reviews) => {
  // All reviews are from Google, so return as-is (already sorted by date in dedupeAndSort)
  return reviews;
};
