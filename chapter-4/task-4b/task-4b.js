import mongoose from "mongoose";
import Post from "./post.model.js";

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/blog";

async function createPost(data) {
  return Post.create(data);
}

async function getPostById(id) {
  return Post.findById(id); 
}

async function updatePost(id, data) {
  return Post.findByIdAndUpdate(id, data, {
    returnDocument: "after", // return the updated post, not the old one
    runValidators: true, // validators don't run on updates by default
  });
}

async function deletePost(id) {
  return Post.findByIdAndDelete(id); // returns the deleted post (or null)
}

async function main() {
  await mongoose.connect(MONGO_URI);
  console.log("Connected to MongoDB");

  const post = await createPost({
    title: "My first post",
    content: "Hello from Mongoose!",
    author: "Alice",
  });
  console.log("Created:", post);

  const found = await getPostById(post._id);
  console.log("Found:", found);

  const updated = await updatePost(post._id, {
    title: "My first post (edited)",
    status: "published",
  });
  console.log("Updated:", updated);

  await deletePost(post._id);
  console.log("After delete:", await getPostById(post._id)); 

  // validation: title too short, content missing
  try {
    await createPost({ title: "Hi", author: "Bob" });
  } catch (err) {
    console.log("Create validation error:", err.message);
  }

  // validation on update: status not in enum
  const post2 = await createPost({ title: "Another post", content: "Text", author: "Bob" });
  try {
    await updatePost(post2._id, { status: "archived" });
  } catch (err) {
    console.log("Update validation error:", err.message);
  }
  await deletePost(post2._id);
}

main()
  .catch((err) => console.log("Error:", err.message))
  .finally(() => mongoose.disconnect());
