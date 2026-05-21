'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Plus, Trash2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useFieldArray, useForm, useWatch } from 'react-hook-form';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { createQuiz, type CreateQuizApiRequest } from '@/lib/api';
import { quizSchema, type QuizFormValues } from '@/lib/schema';

export default function CreateQuizPage() {
  const router = useRouter();
  const queryClient = useQueryClient();

  const form = useForm<QuizFormValues>({
    resolver: zodResolver(quizSchema),
    defaultValues: {
      title: '',
      questions: [{ text: '', type: 'BOOLEAN', answers: 'true', options: '' }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    name: 'questions',
    control: form.control,
  });

  const watchedQuestions = useWatch({
    control: form.control,
    name: 'questions',
  });

  const createMutation = useMutation({
    mutationFn: createQuiz,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['quizzes'] });
      router.push('/quizzes');
    },
    onError: (error) => {
      console.error(error);
      alert('Failed to create quiz. Title might already exist.');
    },
  });

  const onSubmit = (data: QuizFormValues) => {
    const formattedData: CreateQuizApiRequest = {
      title: data.title,
      questions: data.questions.map((q) => ({
        text: q.text,
        type: q.type,
        options:
          q.type === 'CHECKBOX' && q.options
            ? q.options.split(',').map((s) => s.trim())
            : [],
        answers: q.answers.split(',').map((s) => s.trim()),
      })),
    };

    createMutation.mutate(formattedData);
  };

  return (
    <div className="container mx-auto p-8 max-w-3xl">
      <h1 className="text-3xl font-bold mb-8">Create New Quiz</h1>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Quiz Title</FormLabel>
                <FormControl>
                  <Input placeholder="Enter quiz title" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Questions</h2>
            {fields.map((field, index) => {
              const currentType = watchedQuestions?.[index]?.type || field.type;

              return (
                <Card key={field.id}>
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-md">
                      Question {index + 1}
                    </CardTitle>
                    {fields.length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => remove(index)}
                      >
                        <Trash2 className="h-4 w-4 text-red-500" />
                      </Button>
                    )}
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <FormField
                      control={form.control}
                      name={`questions.${index}.text`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Text</FormLabel>
                          <FormControl>
                            <Input placeholder="What is..." {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name={`questions.${index}.type`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Type</FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select type" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="BOOLEAN">
                                True / False
                              </SelectItem>
                              <SelectItem value="INPUT">Short Input</SelectItem>
                              <SelectItem value="CHECKBOX">
                                Multiple Choice (Checkbox)
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </FormItem>
                      )}
                    />

                    {currentType === 'BOOLEAN' && (
                      <FormField
                        control={form.control}
                        name={`questions.${index}.answers`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Correct Answer</FormLabel>
                            <Select
                              onValueChange={field.onChange}
                              defaultValue={field.value || 'true'}
                            >
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select answer" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="true">True</SelectItem>
                                <SelectItem value="false">False</SelectItem>
                              </SelectContent>
                            </Select>
                          </FormItem>
                        )}
                      />
                    )}

                    {currentType === 'INPUT' && (
                      <FormField
                        control={form.control}
                        name={`questions.${index}.answers`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Correct Answer</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Type the exact correct answer"
                                {...field}
                                value={field.value || ''}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    )}

                    {currentType === 'CHECKBOX' && (
                      <>
                        <FormField
                          control={form.control}
                          name={`questions.${index}.options`}
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Options (Comma separated)</FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="Option A, Option B, Option C"
                                  {...field}
                                  value={field.value || ''}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name={`questions.${index}.answers`}
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>
                                Correct Answers (Comma separated)
                              </FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="Option A, Option C"
                                  {...field}
                                  value={field.value || ''}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </>
                    )}
                  </CardContent>
                </Card>
              );
            })}

            <Button
              type="button"
              variant="outline"
              className="w-full"
              onClick={() =>
                append({
                  text: '',
                  type: 'BOOLEAN',
                  answers: 'true',
                  options: '',
                })
              }
            >
              <Plus className="mr-2 h-4 w-4" /> Add Question
            </Button>
          </div>

          <Button
            type="submit"
            className="w-full text-lg h-12"
            disabled={createMutation.isPending}
          >
            {createMutation.isPending ? 'Saving...' : 'Submit Quiz'}
          </Button>
        </form>
      </Form>
    </div>
  );
}
