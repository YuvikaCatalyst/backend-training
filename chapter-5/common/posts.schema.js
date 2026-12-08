import { z } from "zod";

export const createPostSchema = z.object({
  title: z.string().min(3),
  content: z.string().optional(),
  userId: z.number(),
});

export const updatePostSchema = z.object({
  title: z.string().min(3),
  content: z.string().optional(),
});
