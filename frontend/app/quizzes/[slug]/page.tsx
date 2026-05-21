import { fetchQuiz } from '@/lib/api';
import InteractiveQuiz from '@/components/interactive-quiz';
import { notFound } from 'next/navigation';

export default async function QuizDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;

  if (isNaN(Number(resolvedParams.slug))) {
    notFound();
  }

  const quiz = await fetchQuiz(resolvedParams.slug);

  return (
    <div className="container mx-auto p-8 max-w-3xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">{quiz.title}</h1>
        <p className="text-muted-foreground">
          Answer all questions below, then check your score!
        </p>
      </div>

      <InteractiveQuiz quiz={quiz} />
    </div>
  );
}
