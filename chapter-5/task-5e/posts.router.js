import express from "express";
import prisma from "../../shared/db/prisma.js";
import AppError from "../common/AppError.js";
import validate from "../common/validate.js";
import { CreatePostDto, UpdatePostDto } from "../common/posts.dto.js";
import { idParamSchema } from "../common/posts.schema.js";
import task5dRouter from "../task-5d/posts.router.js";

const router = express.Router();

// POST /posts
router.post("/", validate(CreatePostDto, "body"), async (req, res) => {
  const post = await prisma.post.create({ data: req.body });
  res.status(201).json(post);
});

// PUT /posts/:id - only the fields that were sent get updated
router.put(
  "/:id",
  validate(idParamSchema, "params"),
  validate(UpdatePostDto, "body"),
  async (req, res) => {
    const id = req.params.id;

    const existing = await prisma.post.findUnique({ where: { id: id } });
    if (!existing) {
      throw new AppError("Post not found", 404, "NOT_FOUND");
    }

    const post = await prisma.post.update({ where: { id: id }, data: req.body });
    res.json(post);
  }
);

// GET /posts from the earlier tasks
router.use(task5dRouter);

export default router;
