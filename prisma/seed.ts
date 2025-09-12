import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  await prisma.question.createMany({
    data: [
      {
        text: "2 + 2 = ?",
        options: JSON.stringify(["1", "2", "3", "4"]),
        answer: "4",
        difficulty: "EASY",
        topic: "QUANTITATIVE",
      },
    ],
  });
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
