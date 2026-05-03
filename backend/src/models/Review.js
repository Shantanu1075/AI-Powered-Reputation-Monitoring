import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
  {
    businessId: { type: mongoose.Schema.Types.ObjectId, ref: "Business", required: true },
    id: { type: String, required: true },
    source: { type: String, required: true },
    author: { type: String, default: "anonymous" },
    rating: { type: Number, min: 1, max: 5, default: null },
    text: { type: String, required: true },
    url: { type: String, default: null },
    date: { type: Date, required: true },
  },
  {
    timestamps: true,
  }
);

reviewSchema.index({ businessId: 1, id: 1 }, { unique: true });
reviewSchema.index({ businessId: 1, date: -1 });

export const Review = mongoose.model("Review", reviewSchema);
