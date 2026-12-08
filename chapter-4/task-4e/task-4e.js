import pool from "../../shared/db/postgres.js";
import { createTables } from "../../shared/db/schema.js";
import { createUser, createPost } from "../../shared/db/blog.queries.js";

async function getUserWithPosts(userId) {
  const result = await pool.query(
    `SELECT users.id, users.name, posts.title
     FROM users
     JOIN posts ON posts.user_id = users.id
     WHERE users.id = $1`,
    [userId]
  );
  return result.rows;
}

async function main() {
  await createTables();

  const alice = await createUser("Alice", `alice${Date.now()}@example.com`);
  await createPost(alice.id, "Alice post 1", "...");
  await createPost(alice.id, "Alice post 2", "...");

  console.log("Normal:", await getUserWithPosts(alice.id));

  // malicious input
  try {
    await getUserWithPosts("1 OR 1=1; DROP TABLE users; --");
  } catch (err) {
    console.log("Malicious input rejected:", err.message);
  }

  // the users table is still there
  const check = await pool.query("SELECT COUNT(*) FROM users");
  console.log("Users table still exists, rows:", check.rows[0].count);
}

main()
  .catch((err) => console.log("Error:", err.message))
  .finally(() => pool.end());
