import pool from "./postgres.js";

// `db` defaults to the pool. Inside a transaction, pass the transaction's
// client instead so every query runs on that same connection.

export async function createUser(name, email, db = pool) {
  const result = await db.query(
    "INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *",
    [name, email]
  );
  return result.rows[0];
}

export async function createPost(userId, title, content, db = pool) {
  const result = await db.query(
    "INSERT INTO posts (user_id, title, content) VALUES ($1, $2, $3) RETURNING *",
    [userId, title, content]
  );
  return result.rows[0];
}

export async function createComment(postId, userId, content, db = pool) {
  const result = await db.query(
    "INSERT INTO comments (post_id, user_id, content) VALUES ($1, $2, $3) RETURNING *",
    [postId, userId, content]
  );
  return result.rows[0];
}
