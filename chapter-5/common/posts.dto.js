import { z } from "zod";

// what the client must send to create a post
export const CreatePostDto = z.object({
  title: z.string().min(3).max(255),
  content: z.string().optional(),
  status: z.enum(["draft", "published"]).optional(),
  userId: z.number().int().positive(),
});

// same fields, but all optional - send only what you want to change
export const UpdatePostDto = CreatePostDto.partial();
