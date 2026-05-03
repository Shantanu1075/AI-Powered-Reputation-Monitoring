import mongoose from "mongoose";

const DEFAULT_TIMEOUT_MS = 30000;

export const connectDatabase = async () => {
  const uri = process.env.MONGODB_URI;
  
  if (!uri) {
    console.warn("⚠️  MONGODB_URI not set. Running in demo mode (in-memory storage)");
    return;
  }

  mongoose.set("strictQuery", true);

  try {
    await mongoose.connect(uri, {
      connectTimeoutMS: DEFAULT_TIMEOUT_MS,
      serverSelectionTimeoutMS: DEFAULT_TIMEOUT_MS,
    });
    console.log("✅ MongoDB connected");
  } catch (error) {
    console.warn(`⚠️  MongoDB connection failed: ${error.message}. Running in demo mode.`);
  }
};
