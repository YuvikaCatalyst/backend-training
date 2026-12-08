import express from "express";
import prisma from "../../shared/db/prisma.js";
import { getPagination } from "../common/pagination.js";
import task5aRouter from "../task-5a/posts.router.js";

const router = express.Router();

// GET /posts?page=1&limit=10 - edge cases handled in getPagination
router.get("/", async (req, res) => {
  const { page, limit, skip } = getPagination(req.query);

  const data = await prisma.post.findMany({
    skip,
    take: limit,
    orderBy: { id: "asc" },
  });
  const total = await prisma.post.count();

  res.json({ data, total, page, limit, totalPages: Math.ceil(total / limit) });
});

// POST /posts and PUT /posts/:id are reused from task 5a
// (our GET above is matched first, so 5a's GET is never reached)
router.use(task5aRouter);

export default router;
