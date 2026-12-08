import pool from "../../shared/db/postgres.js";
import { createTables } from "../../shared/db/schema.js";
import { createUser, createPost } from "../../shared/db/blog.queries.js";

async function getPostsWithAuthor() {
  const result = await pool.query(
    `SELECT posts.id, posts.title, users.name AS author
     FROM posts
     JOIN users ON users.id = posts.user_id
     ORDER BY posts.created_at DESC`
  );
  return result.rows;
}

async function getUsersWithMoreThan(minPosts) {
  const result = await pool.query(
    `SELECT users.id, users.name, COUNT(posts.id)::int AS post_count
     FROM users
     JOIN posts ON posts.user_id = users.id
     GROUP BY users.id
     HAVING COUNT(posts.id) > $1
     ORDER BY post_count DESC`,
    [minPosts]
  );
  return result.rows;
}

async function main() {
  await createTables();
  const stamp = Date.now();

  const alice = await createUser("Alice", `alice${stamp}@example.com`);
  const bob = await createUser("Bob", `bob${stamp}@example.com`);

  await createPost(alice.id, "Alice post 1", "...");
  await createPost(alice.id, "Alice post 2", "...");
  await createPost(alice.id, "Alice post 3", "...");
  await createPost(bob.id, "Bob post 1", "...");

  console.log("All posts with author name:");
  console.table(await getPostsWithAuthor());

  console.log("Users with more than 2 posts:");
  console.table(await getUsersWithMoreThan(2));

 
  try {
    await createPost(-1, "Orphan post", "...");
  } catch (err) {
    console.log("Foreign key error:", err.message);
  }
}

main()
  .catch((err) => console.log("Error:", err.code || err.message))
  .finally(() => pool.end());
