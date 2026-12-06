import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import CodeGame from "@/components/games/CodeGame";

export default function CodeGamesPage() {
  return (
    <main className="mx-auto max-w-4xl space-y-8 px-6 py-10">
      <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-secondary dark:text-accent">
        <ArrowLeft size={16} /> Home
      </Link>
      <div>
        <h1 className="text-3xl font-bold">Code Games</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-300">
          Coding challenges with lives, scores and streaks. Predict outputs, find bugs, and fill in the blanks.
        </p>
      </div>
      <CodeGame />
    </main>
  );
}
