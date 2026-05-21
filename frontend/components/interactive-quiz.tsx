'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle2, XCircle } from 'lucide-react';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { QuizDetail, Question } from '@/lib/api';

export default function InteractiveQuiz({ quiz }: { quiz: QuizDetail }) {
  const router = useRouter();

  // Track answers using the question ID as the key
  const [userAnswers, setUserAnswers] = useState<
    Record<number, string | string[]>
  >({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const handleStringChange = (questionId: number, value: string) => {
    if (isSubmitted) return;
    setUserAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const handleCheckboxChange = (
    questionId: number,
    option: string,
    checked: boolean,
  ) => {
    if (isSubmitted) return;
    setUserAnswers((prev) => {
      const currentSelection = (prev[questionId] as string[]) || [];
      if (checked) {
        return { ...prev, [questionId]: [...currentSelection, option] };
      } else {
        return {
          ...prev,
          [questionId]: currentSelection.filter((o) => o !== option),
        };
      }
    });
  };

  const checkAnswers = () => {
    let currentScore = 0;

    quiz.questions.forEach((q) => {
      const answer = userAnswers[q.id];
      let isCorrect = false;

      if (!answer) return;

      if (q.type === 'BOOLEAN') {
        isCorrect = answer === q.answers[0];
      } else if (q.type === 'INPUT') {
        // Case-insensitive check for text inputs
        isCorrect = q.answers.some(
          (a) => a.toLowerCase().trim() === String(answer).toLowerCase().trim(),
        );
      } else if (q.type === 'CHECKBOX') {
        const userArr = Array.isArray(answer) ? answer : [];
        // Check if lengths match and every selected option is in the correct answers array
        if (userArr.length === q.answers.length) {
          isCorrect = q.answers.every((a) => userArr.includes(a));
        }
      }

      if (isCorrect) currentScore++;
    });

    setScore(currentScore);
    setIsSubmitted(true);
  };

  const resetQuiz = () => {
    setUserAnswers({});
    setIsSubmitted(false);
    setScore(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-6">
      {quiz.questions.map((q: Question, index: number) => {
        const userAnswer = userAnswers[q.id];

        // Determine styling if submitted
        let isCorrect = false;
        if (isSubmitted) {
          if (q.type === 'CHECKBOX') {
            const userArr = Array.isArray(userAnswer) ? userAnswer : [];
            isCorrect =
              userArr.length === q.answers.length &&
              q.answers.every((a) => userArr.includes(a));
          } else if (q.type === 'INPUT') {
            isCorrect = q.answers.some(
              (a) =>
                a.toLowerCase().trim() ===
                String(userAnswer || '')
                  .toLowerCase()
                  .trim(),
            );
          } else {
            isCorrect = userAnswer === q.answers[0];
          }
        }

        return (
          <Card
            key={q.id}
            className={`transition-colors ${
              isSubmitted
                ? isCorrect
                  ? 'border-green-500 bg-green-50/50 dark:bg-green-950/20'
                  : 'border-red-500 bg-red-50/50 dark:bg-red-950/20'
                : ''
            }`}
          >
            <CardHeader className="flex flex-row items-start justify-between">
              <CardTitle className="text-lg">
                {index + 1}. {q.text}
              </CardTitle>
              {isSubmitted &&
                (isCorrect ? (
                  <CheckCircle2 className="h-6 w-6 text-green-500 shrink-0" />
                ) : (
                  <XCircle className="h-6 w-6 text-red-500 shrink-0" />
                ))}
            </CardHeader>
            <CardContent>
              {q.type === 'BOOLEAN' && (
                <RadioGroup
                  disabled={isSubmitted}
                  value={(userAnswer as string) || ''}
                  onValueChange={(val) => handleStringChange(q.id, val)}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="true" id={`t-${q.id}`} />
                    <Label htmlFor={`t-${q.id}`}>True</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="false" id={`f-${q.id}`} />
                    <Label htmlFor={`f-${q.id}`}>False</Label>
                  </div>
                </RadioGroup>
              )}

              {q.type === 'INPUT' && (
                <div className="space-y-2">
                  <Input
                    disabled={isSubmitted}
                    placeholder="Type your answer..."
                    value={userAnswer || ''}
                    onChange={(e) => handleStringChange(q.id, e.target.value)}
                  />
                </div>
              )}

              {q.type === 'CHECKBOX' && (
                <div className="space-y-3">
                  {q.options.map((opt, i) => (
                    <div key={i} className="flex items-center space-x-2">
                      <Checkbox
                        disabled={isSubmitted}
                        id={`cb-${q.id}-${i}`}
                        checked={((userAnswer as string[]) || []).includes(opt)}
                        onCheckedChange={(checked) =>
                          handleCheckboxChange(q.id, opt, checked as boolean)
                        }
                      />
                      <Label htmlFor={`cb-${q.id}-${i}`}>{opt}</Label>
                    </div>
                  ))}
                </div>
              )}

              {/* Feedback when submitted and wrong */}
              {isSubmitted && !isCorrect && (
                <div className="mt-4 p-3 bg-red-100 dark:bg-red-900/30 rounded-md">
                  <p className="text-sm font-semibold text-red-800 dark:text-red-200">
                    Correct Answer:{' '}
                    {q.type === 'CHECKBOX'
                      ? q.answers.join(', ')
                      : q.answers[0]}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        );
      })}

      <div className="pt-6 border-t flex flex-col items-center gap-6">
        {!isSubmitted ? (
          <Button
            size="lg"
            className="w-full sm:w-auto text-lg px-12"
            onClick={checkAnswers}
          >
            Check Answers
          </Button>
        ) : (
          <div className="text-center w-full space-y-6">
            <h2 className="text-3xl font-bold">
              You scored {score} out of {quiz.questions.length}!
            </h2>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button size="lg" variant="outline" onClick={resetQuiz}>
                Start Again
              </Button>
              <Button size="lg" onClick={() => router.push('/quizzes')}>
                Back to All Quizzes
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
