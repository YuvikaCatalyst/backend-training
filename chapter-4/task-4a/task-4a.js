import pg from "pg";

const { Pool } = pg;

const pool = new Pool({
  connectionString:
    process.env.DATABASE_URL || "postgres://postgres:root123@localhost:5432/blog",
});


async function createTables() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      created_at TIMESTAMP DEFAULT NOW()
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS posts (
      id SERIAL PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      title VARCHAR(255) NOT NULL,
      content TEXT,
      created_at TIMESTAMP DEFAULT NOW()
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS comments (
      id SERIAL PRIMARY KEY,
      post_id INTEGER NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
      user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
      content TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT NOW()
    )
  `);

  // Postgres indexes PRIMARY KEY and UNIQUE columns automatically,
  // but not foreign keys. We filter/join on these, so index them.
  await pool.query(`CREATE INDEX IF NOT EXISTS idx_posts_user_id ON posts(user_id)`);
  await pool.query(`CREATE INDEX IF NOT EXISTS idx_comments_post_id ON comments(post_id)`);
}

async function createUser(name, email) {
  const result = await pool.query(
    "INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *",
    [name, email]
  );
  return result.rows[0];
}

async function createPost(userId, title, content) {
  const result = await pool.query(
    "INSERT INTO posts (user_id, title, content) VALUES ($1, $2, $3) RETURNING *",
    [userId, title, content]
  );
  return result.rows[0];
}

async function createComment(postId, userId, content) {
  const result = await pool.query(
    "INSERT INTO comments (post_id, user_id, content) VALUES ($1, $2, $3) RETURNING *",
    [postId, userId, content]
  );
  return result.rows[0];
}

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
