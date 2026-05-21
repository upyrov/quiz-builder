import { Module } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { QuizService } from './quiz.service';
import { QuizzesController } from './quizzes.controller';

@Module({
  controllers: [QuizzesController],
  providers: [PrismaService, QuizService],
})
export class QuizzesModule {}
