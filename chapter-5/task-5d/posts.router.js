import express from "express";
import validate from "../common/validate.js";
import {
  createPostSchema,
  updatePostSchema,
  idParamSchema,
  postsQuerySchema,
} from "../common/posts.schema.js";
import task5cRouter from "../task-5c/posts.router.js";

const router = express.Router();

// validate first - if the data is fine, next() passes the request
// on to the routes from the earlier tasks
router.get("/", validate(postsQuerySchema, "query"));
router.post("/", validate(createPostSchema, "body"));
router.put("/:id", validate(idParamSchema, "params"), validate(updatePostSchema, "body"));

router.use(task5cRouter);

export default router;
