import { connectMongo, disconnectMongo } from "../../shared/db/mongo.js";
import Post from "../../shared/models/post.model.js";

async function main() {
  await connectMongo();

  const post = await Post.create({
    title: "My First Mongoose Post",
    content: "Hello!",
    author: "Alice",
  });
  console.log("After create:", post.title, "->", post.slug);

  const updated = await Post.findByIdAndUpdate(
    post._id,
    { title: "Updated Title Here" },
    { returnDocument: "after" }
  );
  console.log("After findByIdAndUpdate:", updated.title, "->", updated.slug);

  await Post.findByIdAndDelete(post._id);
}

main()
  .catch((err) => console.log("Error:", err.message))
  .finally(() => disconnectMongo());
