import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { DATABASE_URL } from "./config.js";

// Prisma 7 connects through a driver adapter (here: the pg driver).
const adapter = new PrismaPg({ connectionString: DATABASE_URL });

// Singleton: create ONE PrismaClient and reuse it everywhere.
// Each PrismaClient opens its own connection pool, so creating many wastes connections.
const prisma = new PrismaClient({ adapter });

export default prisma;
