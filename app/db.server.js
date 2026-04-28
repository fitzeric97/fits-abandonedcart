import { PrismaClient } from "@prisma/client";

// Single Prisma client across hot-reloads in dev. In production this module
// is loaded once so the cache trick is a no-op.
const globalForPrisma = globalThis;
const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

export default prisma;
