// Connection URLs in one place, shared by pg, Prisma and Mongoose.
export const DATABASE_URL =
  process.env.DATABASE_URL || "postgres://postgres:root123@localhost:5432/blog";

export const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/blog";
