import * as z from 'zod';

export const quizSchema = z.object({
  title: z.string().min(1, 'Quiz title is required'),
  questions: z
    .array(
      z.object({
        text: z.string().min(1, 'Question text is required'),
        type: z.enum(['BOOLEAN', 'INPUT', 'CHECKBOX']),
        options: z.string().optional(),
        answers: z.string().min(1, 'Answer is required'),
      }),
    )
    .min(1, 'Add at least one question'),
});

export type QuizFormValues = z.infer<typeof quizSchema>;
