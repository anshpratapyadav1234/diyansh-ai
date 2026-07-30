import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error(
    "Please define the MONGODB_URI environment variable in .env.local"
  );
}

declare global {
  var mongooseCache:
    | {
        conn: typeof mongoose | null;
        promise: Promise<typeof mongoose> | null;
      }
    | undefined;
}

const cached = global.mongooseCache || {
  conn: null,
  promise: null,
};

global.mongooseCache = cached;

export async function connectDB() {
  if (cached.conn) {
    console.log("Using cached MongoDB connection");
    return cached.conn;
  }

  if (!cached.promise) {
    mongoose.set("strictQuery", true);

    console.log("Connecting to MongoDB...");
    console.log("URI Exists:", !!MONGODB_URI);

    cached.promise = mongoose.connect(MONGODB_URI!, {
      dbName: "DIYANSH_AI",
      serverSelectionTimeoutMS: 10000,
    });
  }

  try {
    cached.conn = await cached.promise;

    console.log("✅ MongoDB Connected");
    console.log("Ready State:", mongoose.connection.readyState);
    console.log("Database:", mongoose.connection.db?.databaseName);

    return cached.conn;
  } catch (error) {
    cached.promise = null;
    console.error("❌ MongoDB Error:", error);
    throw error;
  }
}