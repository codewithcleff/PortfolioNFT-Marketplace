import mongoose from "mongoose";

const MONGODB_URI = process.env.NEXT_PUBLIC_MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error("❌ MongoDB URI is missing! Add it to .env.local");
}

// Extend globalThis directly to store the connection
interface GlobalMongoose {
  mongooseConn?: Promise<typeof mongoose>;
}

const globalWithMongoose = globalThis as GlobalMongoose;

// Store connection globally to prevent multiple instances in development
let mongooseConn: Promise<typeof mongoose> | null = globalWithMongoose.mongooseConn || null;

const connectDB = async () => {
  if (mongooseConn) {
    console.log("✅ Using existing MongoDB connection");
    return mongooseConn;
  }

  try {
    mongooseConn = mongoose.connect(MONGODB_URI, {
      dbName: "raymintD",
      serverSelectionTimeoutMS: 5000, // Optional timeout setting
    });

    globalWithMongoose.mongooseConn = mongooseConn; // Store globally
    await mongooseConn;
    console.log("🚀 MongoDB connected successfully");
    return mongooseConn;
  } catch (error) {
    console.error("❌ MongoDB connection error:", error);
    throw new Error("Failed to connect to MongoDB");
  }
};

export default connectDB;
