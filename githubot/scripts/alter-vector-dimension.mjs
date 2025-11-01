import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

async function main() {
  try {
    console.log("Altering summaryEmbedding to vector(3072)...");
    await db.$executeRawUnsafe(
      'ALTER TABLE "SourceCodeEmbedding" ALTER COLUMN "summaryEmbedding" TYPE vector(3072)',
    );
    console.log("Done.");
  } catch (e) {
    console.error("Alter failed:", e);
    process.exitCode = 1;
  } finally {
    await db.$disconnect();
  }
}

main();
