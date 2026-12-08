import { z } from "zod";

export const POST_STATUSES = ["draft", "published"];

export const createPostSchema = z.object({
  title: z.string().min(3),
  content: z.string().optional(),
  status: z.enum(POST_STATUSES).optional(), 
  userId: z.number(),
});

export const updatePostSchema = z.object({
  title: z.string().min(3),
  content: z.string().optional(),
  status: z.enum(POST_STATUSES).optional(),
});

// task 5d: route params are strings, so coerce "5" -> 5
export const idParamSchema = z.object({
  id: z.coerce.number().int().positive(),
});

// task 5d: query params for GET /posts
export const postsQuerySchema = z.object({
  page: z.string().optional(),
  limit: z.string().optional(),
  status: z.enum(POST_STATUSES).optional(),
  authorId: z.coerce.number().int().positive().optional(),
  sortBy: z.enum(["id", "title", "createdAt"]).default("createdAt"),
  order: z.enum(["asc", "desc"]).default("desc"),
});
