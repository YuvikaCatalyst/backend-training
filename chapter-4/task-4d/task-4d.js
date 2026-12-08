import pool from "../../shared/db/postgres.js";
import { createTables } from "../../shared/db/schema.js";
import { createUser, createPost } from "../../shared/db/blog.queries.js";

async function createUserWithPost(name, email, title, content, duplicateEmail) {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const user = await createUser(name, email, client);
    console.log("Inserted user (not committed yet):", user.id);

    const post = await createPost(user.id, title, content, client);
    console.log("Inserted post (not committed yet):", post.id);

    await createUser("Duplicate", duplicateEmail, client);

    await client.query("COMMIT");
    return { user, post };
  } catch (err) {
    await client.query("ROLLBACK"); 
    console.log("Transaction failed, rolled back:", err.message);
    throw err;
  } finally {
    client.release(); 
  }
}

async function userExists(email) {
  const result = await pool.query("SELECT id FROM users WHERE email = $1", [email]);
  return result.rows.length > 0;
}

async function postExists(title) {
  const result = await pool.query("SELECT id FROM posts WHERE title = $1", [title]);
  return result.rows.length > 0;
}

async function main() {
  await createTables();
  const stamp = Date.now();

  // a user that already exists, so the transaction can hit a duplicate email
  const existing = await createUser("Existing", `existing${stamp}@example.com`);

  const newEmail = `carol${stamp}@example.com`;
  const newTitle = `Carol's post ${stamp}`;

  try {
    await createUserWithPost("Carol", newEmail, newTitle, "Hello!", existing.email);
  } catch {
    // expected - already logged inside createUserWithPost
  }

  console.log("Carol exists?", await userExists(newEmail)); 
  console.log("Carol's post exists?", await postExists(newTitle)); 
}

main()
  .catch((err) => console.log("Error:", err.code || err.message))
  .finally(() => pool.end());
