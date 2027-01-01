import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { seedDatabase } from "../lib/seed-database";

/**
 * Runs during a Vercel build after `prisma db push`. Seeds only when the
 * database has no profile yet, so later deploys never overwrite admin edits.
 */
async function main() {
  if (!process.env.DATABASE_URL) {
    console.log("DATABASE_URL is not set; skipping database seed.");
    return;
  }
  const prisma = new PrismaClient();
  try {
    const existing = await prisma.profile.count();
    if (existing > 0) {
      console.log("Database already seeded; keeping existing content.");
      return;
    }
    await seedDatabase(prisma);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
