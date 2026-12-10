import mongoose from "mongoose";

/**
 * Connects Mongoose to the MongoDB database.
 * Fails fast during startup if MONGODB_URI is missing or unreachable.
 */
export async function connectDB(uri) {
  if (!uri) {
    throw new Error("MONGODB_URI environment variable is not defined.");
  }

  mongoose.set("strictQuery", true);

  const connection = await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 5000,
  });

  return connection;
}
