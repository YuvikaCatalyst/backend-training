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
