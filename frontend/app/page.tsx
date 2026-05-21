import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlayCircle } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center px-4 space-y-16 py-12">
      <div className="space-y-6 max-w-4xl mx-auto">
        <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
          Build and play <span className="text-primary">custom quizzes</span>.
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Challenge yourself and others with interactive technical questions,
          trivia, and more. Create, share, and test your knowledge instantly.
        </p>
      </div>

      <Link
        href="/quizzes"
        className="flex flex-col sm:flex-row gap-4 w-full justify-center max-w-md"
      >
        <Button size="lg" className="w-full h-14 text-lg gap-2">
          <PlayCircle className="w-5 h-5" />
          Browse Quizzes
        </Button>
      </Link>
    </div>
  );
}
