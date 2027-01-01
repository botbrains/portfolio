import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { seedDatabase } from "../lib/seed-database";

const prisma = new PrismaClient();

seedDatabase(prisma)
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
