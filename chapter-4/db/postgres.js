import pg from "pg";

const { Pool } = pg;

const pool = new Pool({
  connectionString:
    process.env.DATABASE_URL || "postgres://postgres:root123@localhost:5432/blog",
});

export default pool;
