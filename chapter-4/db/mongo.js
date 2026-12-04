import mongoose from "mongoose";

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/blog";

export async function connectMongo() {
  await mongoose.connect(MONGO_URI);
  console.log("Connected to MongoDB");
}

export async function disconnectMongo() {
  await mongoose.disconnect();
}
