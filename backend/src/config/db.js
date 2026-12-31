import mongoose from "mongoose";
import { env } from "./env.js";

/**
 * Connects to MongoDB if MONGODB_URI is set.
 * The server keeps running even if the DB is down, so email still works.
 */
export const connectDB = async () => {
  if (!env.mongoUri) return false;
  try {
    const conn = await mongoose.connect(env.mongoUri, {
      dbName: env.mongoDbName,
      serverSelectionTimeoutMS: 10000,
    });
    console.log(`✅ MongoDB connected: ${conn.connection.host}/${env.mongoDbName}`);
    return true;
  } catch (err) {
    console.error("❌ MongoDB connection failed:", err.message);
    return false;
  }
};

export const isDbReady = () => mongoose.connection.readyState === 1;
