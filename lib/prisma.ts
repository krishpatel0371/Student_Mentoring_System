import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const globalForPrisma = globalThis as unknown as {
    prisma: PrismaClient | undefined;
};

const pool = new Pool({
    connectionString: process.env.DIRECT_URL || process.env.DATABASE_URL!,
});

const adapter = new PrismaPg(pool);

// TEMPORARY: force a reload of the client to pick up our schema change
// without requiring a full manual restart of the Next.js dev server.
if (process.env.NODE_ENV !== "production") {
    globalForPrisma.prisma = undefined;
}

export const prisma =
    globalForPrisma.prisma ??
    new PrismaClient({
        adapter,
        log: ["error"],
    });

if (process.env.NODE_ENV !== "production") {
    globalForPrisma.prisma = prisma;
}
