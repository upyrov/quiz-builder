export type QuestionType = 'BOOLEAN' | 'INPUT' | 'CHECKBOX';

export interface BaseQuestion {
  text: string;
  type: QuestionType;
  options?: string[];
  answers: string[];
}

export interface Question extends BaseQuestion {
  id: number;
  options: string[];
  quizId: number;
}

export interface BaseQuiz {
  id: number;
  title: string;
}

export interface QuizDetail extends BaseQuiz {
  questions: Question[];
}

export interface QuizListItem extends BaseQuiz {
  questionCount: number;
}

export interface CreateQuizApiRequest {
  title: string;
  questions: BaseQuestion[];
}

const API_BASE_URL = `${process.env.NEXT_PUBLIC_API_URL}/quizzes`;

async function apiFetch<T>(
  path: string,
  errorMessage: string,
  options?: RequestInit,
): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });

  if (!res.ok) throw new Error(errorMessage);

  return res.json();
}

export function createQuiz(data: CreateQuizApiRequest): Promise<QuizDetail> {
  return apiFetch<QuizDetail>('', 'Failed to create quiz', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export function fetchQuizzes(): Promise<QuizListItem[]> {
  return apiFetch<QuizListItem[]>('', 'Failed to fetch quizzes');
}

export function fetchQuiz(id: string): Promise<QuizDetail> {
  return apiFetch<QuizDetail>(`/${id}`, 'Failed to fetch quiz');
}

export function deleteQuiz(id: number): Promise<void> {
  return apiFetch<void>(`/${id}`, 'Failed to delete quiz', {
    method: 'DELETE',
  });
}
