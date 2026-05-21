import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateQuizDto } from './create-quiz.dto';

@Injectable()
export class QuizService {
  constructor(private prisma: PrismaService) {}

  async create(createQuizDto: CreateQuizDto) {
    const existingQuiz = await this.prisma.quiz.findUnique({
      where: { title: createQuizDto.title },
    });

    if (existingQuiz) {
      throw new ConflictException('A quiz with this title already exists');
    }

    return this.prisma.quiz.create({
      data: {
        title: createQuizDto.title,
        questions: {
          create: createQuizDto.questions,
        },
      },
      include: {
        questions: true,
      },
    });
  }

  async findAll() {
    const quizzes = await this.prisma.quiz.findMany({
      include: {
        _count: {
          select: { questions: true },
        },
      },
    });

    return quizzes.map((quiz) => ({
      id: quiz.id,
      title: quiz.title,
      questionCount: quiz._count.questions,
    }));
  }

  async findOne(id: number) {
    const quiz = await this.prisma.quiz.findUnique({
      where: { id },
      include: { questions: true },
    });

    if (!quiz) {
      throw new NotFoundException();
    }

    return quiz;
  }

  async remove(id: number) {
    // Ensure quiz exists before deleting
    await this.findOne(id);

    return this.prisma.quiz.delete({
      where: { id },
    });
  }
}
