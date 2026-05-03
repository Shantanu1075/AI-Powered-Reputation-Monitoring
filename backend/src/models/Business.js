import mongoose from "mongoose";

const businessSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    lastFetchedAt: { type: Date, default: null },
  },
  {
    timestamps: true,
  }
);

businessSchema.index({ name: 1, location: 1 }, { unique: true });

export const Business = mongoose.model("Business", businessSchema);
