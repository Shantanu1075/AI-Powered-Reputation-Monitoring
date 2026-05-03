export const unifiedReviewSchema = {
  id: "string",
  source: "string",
  author: "string",
  rating: "number | null",
  text: "string",
  url: "string | null",
  date: "ISO date string",
};

export const normalizeReviewForLog = (review) => ({
  id: review.id,
  source: review.source,
  rating: review.rating,
  date: review.date,
});
