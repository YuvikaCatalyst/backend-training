import pool from "../../shared/db/postgres.js";
import { createTables } from "../../shared/db/schema.js";
import { createUser, createPost, createComment } from "../../shared/db/blog.queries.js";

async function getPostsByUser(userId) {
  const result = await pool.query(
    `SELECT posts.id, posts.title, users.name AS author, COUNT(comments.id)::int AS comment_count
     FROM posts
     JOIN users ON users.id = posts.user_id
     LEFT JOIN comments ON comments.post_id = posts.id
     WHERE posts.user_id = $1
     GROUP BY posts.id, users.name
     ORDER BY posts.created_at DESC`,
    [userId]
  );
  return result.rows;
}

async function updatePostTitle(postId, userId, newTitle) {
  const result = await pool.query(
    "UPDATE posts SET title = $1 WHERE id = $2 AND user_id = $3 RETURNING *",
    [newTitle, postId, userId]
  );
  return result.rows[0] || null;
}

async function main() {
  await createTables();
  const stamp = Date.now();

  const alice = await createUser("Alice", `alice${stamp}@example.com`);
  const bob = await createUser("Bob", `bob${stamp}@example.com`);
  console.log("Created users:", alice, bob);

  const post1 = await createPost(alice.id, "My first post", "Hello world!");
  const post2 = await createPost(alice.id, "Second post", "Another post");
  console.log("Created posts:", post1, post2);

  await createComment(post1.id, bob.id, "Nice post!");
  await createComment(post1.id, bob.id, "Great read");

  const posts = await getPostsByUser(alice.id);
  console.log("Alice's posts with comment counts:");
  console.table(posts);

  const updated = await updatePostTitle(post1.id, alice.id, "My first post (edited)");
  console.log("Updated post:", updated);

  const notAllowed = await updatePostTitle(post1.id, bob.id, "Hacked");
  console.log("Bob editing Alice's post:", notAllowed);
}

main()
  .catch((err) => console.log("Error:", err.code || err.message))
  .finally(() => pool.end());
