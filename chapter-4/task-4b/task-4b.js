import { connectMongo, disconnectMongo } from "../../shared/db/mongo.js";
import Post from "../../shared/models/post.model.js";

async function createPost(data) {
  return Post.create(data);
}

async function getPostById(id) {
  return Post.findById(id); 
}

async function updatePost(id, data) {
  return Post.findByIdAndUpdate(id, data, {
    returnDocument: "after", 
    runValidators: true, 
  });
}

async function deletePost(id) {
  return Post.findByIdAndDelete(id); 
}

async function main() {
  await connectMongo();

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

  try {
    await createPost({ title: "Hi", author: "Bob" });
  } catch (err) {
    console.log("Create validation error:", err.message);
  }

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
  .finally(() => disconnectMongo());
