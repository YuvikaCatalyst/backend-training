import "express-async-errors";
import express from "express";
import postsRouter from "./posts.router.js";

const app = express();

app.use(express.json());

app.use("/posts", postsRouter);

// 404 for unknown routes
app.use((req, res) => {
  res.status(404).json({
    error: { code: "NOT_FOUND", message: "Route not found", details: null },
  });
});

// global error handler - always returns { error: { code, message, details } }
app.use((err, req, res, next) => {
  res.status(err.statusCode || 500).json({
    error: {
      code: err.code || "INTERNAL_ERROR",
      message: err.message,
      details: err.details || null,
    },
  });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
