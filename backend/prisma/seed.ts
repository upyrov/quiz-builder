import 'dotenv/config';
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from 'src/generated/prisma/client';

const connectionString = `${process.env.DATABASE_URL}`;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.question.deleteMany();
  await prisma.quiz.deleteMany();

  const techQuiz = await prisma.quiz.create({
    data: {
      title: 'General Tech Knowledge 101',
      questions: {
        create: [
          {
            text: 'HTML stands for HyperText Markup Language.',
            type: 'BOOLEAN',
            options: [],
            answers: ['true'],
          },
          {
            text: 'Which company developed the React framework?',
            type: 'INPUT',
            options: [],
            answers: ['Facebook', 'Meta'],
          },
          {
            text: 'Which of the following are valid JavaScript variable declarations?',
            type: 'CHECKBOX',
            options: ['let', 'var', 'def', 'const'],
            answers: ['let', 'var', 'const'],
          },
        ],
      },
    },
  });

  const gameQuiz = await prisma.quiz.create({
    data: {
      title: 'Retro Video Game Trivia',
      questions: {
        create: [
          {
            text: 'Mario first appeared in the game Donkey Kong.',
            type: 'BOOLEAN',
            options: [],
            answers: ['true'],
          },
          {
            text: 'What is the name of the main protagonist in the Legend of Zelda series?',
            type: 'INPUT',
            options: [],
            answers: ['Link'],
          },
          {
            text: 'Which of these consoles were released by Nintendo?',
            type: 'CHECKBOX',
            options: ['Genesis', 'GameCube', 'Dreamcast', 'Wii', 'PlayStation'],
            answers: ['GameCube', 'Wii'],
          },
        ],
      },
    },
  });

  console.log({ techQuiz, gameQuiz });
}

main()
  .then(async () => {
    await prisma.$disconnect();
    await pool.end();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    await pool.end();
    process.exit(1);
  });
