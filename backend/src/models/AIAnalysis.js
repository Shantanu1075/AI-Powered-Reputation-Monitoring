import mongoose from "mongoose";

const aiAnalysisSchema = new mongoose.Schema(
  {
    businessId: { type: mongoose.Schema.Types.ObjectId, ref: "Business", required: true },
    reviewId: { type: mongoose.Schema.Types.ObjectId, ref: "Review", default: null },
    sentiment: { type: String, enum: ["positive", "neutral", "negative"], default: "neutral" },
    sentiment_score: { type: Number, min: 0, max: 100, default: 50 },
    key_themes: { type: [String], default: [] },
    positives: { type: [String], default: [] },
    negatives: { type: [String], default: [] },
    summary: { type: String, default: "" },
    emotion: { type: String, default: "" },
    priority: { type: String, default: "" },
    key_topics: { type: [String], default: [] },
    suggested_response: { type: String, default: "" },
    positive_summary: { type: String, default: "" },
    negative_summary: { type: String, default: "" },
    neutral_summary: { type: String, default: "" },
    top_complaints: { type: [String], default: [] },
    top_compliments: { type: [String], default: [] },
    recommendations: { type: [String], default: [] },
  },
  {
    timestamps: true,
  }
);

aiAnalysisSchema.index({ businessId: 1, reviewId: 1 }, { unique: true });

export const AIAnalysis = mongoose.model("AIAnalysis", aiAnalysisSchema);
