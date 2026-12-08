import express from "express";
import prisma from "../../shared/db/prisma.js";
import AppError from "../common/AppError.js";
import { getPagination } from "../common/pagination.js";
import task5bRouter from "../task-5b/posts.router.js";

const router = express.Router();

const allowedSortFields = ["id", "title", "createdAt"];

router.get("/", async (req, res) => {
  const { page, limit, skip } = getPagination(req.query);

  const { status, authorId, sortBy = "createdAt", order = "desc" } = req.query;

  if (!allowedSortFields.includes(sortBy)) {
    throw new AppError("Invalid sortBy field", 400, "INVALID_SORT_FIELD");
  }

  // filters
  const where = {};

  if (status) {
    where.status = status;
  }

  if (authorId) {
    where.userId = Number(authorId);
  }

  // sorting
  const orderBy = {};
  orderBy[sortBy] = order;

  const posts = await prisma.post.findMany({
    where: where,
    orderBy: orderBy,
    skip: skip,
    take: limit,
  });

  const total = await prisma.post.count({ where: where });

  res.json({
    data: posts,
    total: total,
    page: page,
    limit: limit,
    totalPages: Math.ceil(total / limit),
  });
});

// POST and PUT routes from previous tasks
router.use(task5bRouter);

export default router;
