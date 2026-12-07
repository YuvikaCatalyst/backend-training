import { defineConfig } from "prisma/config";
import { DATABASE_URL } from "./chapter-4/db/config.js";

// Prisma 7: the connection URL for the CLI (migrate, studio, db pull)
// lives here instead of in schema.prisma.
export default defineConfig({
  schema: "chapter-4/prisma/schema.prisma",
  datasource: {
    url: DATABASE_URL,
  },
});
