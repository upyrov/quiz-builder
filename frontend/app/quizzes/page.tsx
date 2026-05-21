'use client';

import Link from 'next/link';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Trash2 } from 'lucide-react';
import { fetchQuizzes, deleteQuiz, type QuizListItem } from '@/lib/api';

import { Card, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

export default function QuizzesPage() {
  const queryClient = useQueryClient();

  const {
    data: quizzes,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['quizzes'],
    queryFn: fetchQuizzes,
  });

  const deleteMutation = useMutation({
    mutationFn: deleteQuiz,
    onMutate: async (deletedId) => {
      await queryClient.cancelQueries({ queryKey: ['quizzes'] });
      const previousQuizzes = queryClient.getQueryData(['quizzes']);

      queryClient.setQueryData(
        ['quizzes'],
        (old: QuizListItem[] | undefined) =>
          old ? old.filter((quiz) => quiz.id !== deletedId) : [],
      );

      return { previousQuizzes };
    },
    onError: (err, newTodo, context) => {
      if (context?.previousQuizzes) {
        queryClient.setQueryData(['quizzes'], context.previousQuizzes);
      }
      alert('Failed to delete quiz.');
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['quizzes'] });
    },
  });

  if (isLoading)
    return <div className="p-8 text-center text-lg">Loading quizzes...</div>;
  if (isError)
    return (
      <div className="p-8 text-center text-red-500">
        Failed to load quizzes.
      </div>
    );

  return (
    <div className="container mx-auto p-8 max-w-4xl">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">All Quizzes</h1>
        <Link href="/create">
          <Button>Create New Quiz</Button>
        </Link>
      </div>

      <div className="grid gap-4">
        {quizzes?.length === 0 && (
          <p className="text-muted-foreground text-center py-8">
            No quizzes found. Create one to get started!
          </p>
        )}

        {quizzes?.map((quiz) => (
          <Card
            key={quiz.id}
            className="transition-all hover:shadow-md border border-border/50"
          >
            <div className="flex items-center justify-between p-6">
              <Link
                href={`/quizzes/${quiz.id}`}
                className="flex-1 block focus:outline-none group"
              >
                <CardTitle className="mb-2 text-xl group-hover:text-primary transition-colors">
                  {quiz.title}
                </CardTitle>
                <CardDescription className="text-base">
                  {quiz.questionCount}{' '}
                  {quiz.questionCount === 1 ? 'Question' : 'Questions'}
                </CardDescription>
              </Link>

              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button
                    variant="destructive"
                    size="icon"
                    className="ml-4 shrink-0"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Delete Quiz?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This action cannot be undone. This will permanently delete
                      the `&quot;{quiz.title}`&quot; quiz and remove all
                      associated questions.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction
                      onClick={() => deleteMutation.mutate(quiz.id)}
                      className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                    >
                      Delete
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
