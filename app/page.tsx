import AnimatedBackground from "@/components/ui/AnimatedBackground";
import ThemeToggle from "@/components/ui/ThemeToggle";
import LearningCard from "@/components/home/LearningCard";
import AnimatedTitle from "@/components/home/AnimatedTitle";

export default function HomePage() {
  return (
    <>
      <AnimatedBackground />
      <main className="mx-auto flex min-h-screen max-w-6xl flex-col px-6 py-10">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_12px_rgb(var(--accent)/0.8)]" />
            <span className="text-sm font-semibold uppercase tracking-[0.25em] text-primary dark:text-slate-200">
              AI Learning
            </span>
          </div>
          <ThemeToggle />
        </header>

        <section className="mt-16 text-center">
          <AnimatedTitle
            text="AI PERSONAL LEARNING ASSISTANT"
            className="text-4xl font-bold tracking-tight sm:text-6xl"
          />
          <p className="fade-up mt-6 font-serif text-lg italic text-slate-600 dark:text-slate-300">
            Your Personal AI Teacher – Learn, Practice and Improve.
          </p>
        </section>

        <section className="mt-14 grid gap-8 md:grid-cols-2">
          <LearningCard
            href="/programming"
            emoji="💻"
            iconName="code"
            title="PROGRAMMING QUESTIONS"
            description="Learn programming with suitable languages, working code, line-by-line explanations, examples, and coding tests."
            delay={0.3}
          />
          <LearningCard
            href="/theory"
            emoji="📚"
            iconName="book"
            title="THEORY QUESTIONS"
            description="Understand difficult academic concepts through simple explanations, diagrams, real-world examples, interactive games, and examinations."
            delay={0.45}
          />
        </section>

        <section className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <LearningCard
            href="/history"
            emoji="🕘"
            iconName="history"
            title="HISTORY"
            description="Revisit your previous questions, lessons and explanations."
            delay={0.6}
            compact
          />
          <LearningCard
            href="/games"
            emoji="🎮"
            iconName="gamepad"
            title="STUDY GAMES"
            description="Quick matching games that test your memory of key concepts."
            delay={0.7}
            compact
          />
          <LearningCard
            href="/syntax"
            emoji="⌨️"
            iconName="terminal"
            title="SYNTAX"
            description="Every topic for each language, with syntax, example and output."
            delay={0.8}
            compact
          />
          <LearningCard
            href="/code-games"
            emoji="🕹️"
            iconName="trophy"
            title="CODE GAMES"
            description="Coding challenges with lives, scores and streaks in every language."
            delay={0.9}
            compact
          />
        </section>

        <footer className="mt-12 text-center font-serif text-sm italic text-slate-500 dark:text-slate-400">
          Learn Smarter. Understand Better. Practice More.
        </footer>
      </main>
    </>
  );
}
