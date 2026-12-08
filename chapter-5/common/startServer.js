import "express-async-errors";
import express from "express";
import { notFound, errorHandler } from "./errorHandlers.js";

// Same Express setup for every chapter-5 task:
// only the posts router changes from task to task.
export default function startServer(postsRouter) {
  const app = express();

  app.use(express.json());

  app.use("/posts", postsRouter);

  app.use(notFound);
  app.use(errorHandler); 

  app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
  });
}
