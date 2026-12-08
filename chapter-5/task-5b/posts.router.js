import express from "express";
import prisma from "../../shared/db/prisma.js";
import task5aRouter from "../task-5a/posts.router.js";

const router = express.Router();

const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 10;
const MAX_LIMIT = 50;

// GET /posts?page=1&limit=10 - with edge cases handled
router.get("/", async (req, res) => {
  let page = Math.floor(Number(req.query.page)) || DEFAULT_PAGE;
  let limit = Math.floor(Number(req.query.limit)) || DEFAULT_LIMIT;

  if (page < 1) page = DEFAULT_PAGE;
  if (limit < 1) limit = DEFAULT_LIMIT; 
  if (limit > MAX_LIMIT) limit = MAX_LIMIT;

  const data = await prisma.post.findMany({
    skip: (page - 1) * limit,
    take: limit,
    orderBy: { id: "asc" },
  });
  const total = await prisma.post.count();

  res.json({ data, total, page, limit, totalPages: Math.ceil(total / limit) });
});

// POST /posts and PUT /posts/:id are reused from task 5a
router.use(task5aRouter);

export default router;
