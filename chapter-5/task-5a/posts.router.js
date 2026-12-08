import express from "express";
import prisma from "../../shared/db/prisma.js";
import AppError from "../common/AppError.js";
import { createPostSchema, updatePostSchema } from "../common/posts.schema.js";

const router = express.Router();

// GET /posts?page=1&limit=10
router.get("/", async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;

  const posts = await prisma.post.findMany({
    skip: (page - 1) * limit,
    take: limit,
  });
  const total = await prisma.post.count();

  res.json({ data: posts, total, page, limit });
});

// POST /posts
router.post("/", async (req, res) => {
  const result = createPostSchema.safeParse(req.body);
  if (!result.success) {
    throw new AppError("Invalid input", 400, "VALIDATION_ERROR", result.error.issues);
  }

  const post = await prisma.post.create({ data: result.data });
  res.status(201).json(post);
});

// PUT /posts/:id
router.put("/:id", async (req, res) => {
  const id = Number(req.params.id);

  const result = updatePostSchema.safeParse(req.body);
  if (!result.success) {
    throw new AppError("Invalid input", 400, "VALIDATION_ERROR", result.error.issues);
  }

  const existing = await prisma.post.findUnique({ where: { id } });
  if (!existing) {
    throw new AppError("Post not found", 404, "NOT_FOUND");
  }

  const post = await prisma.post.update({ where: { id }, data: result.data });
  res.json(post);
});

export default router;
