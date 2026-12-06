import AnimatedBackground from "@/components/ui/AnimatedBackground";
import ThemeToggle from "@/components/ui/ThemeToggle";
import ThemePicker from "@/components/theme/ThemePicker";
import LearningCard from "@/components/home/LearningCard";

export default function HomePage() {
  return (
    <>
      <AnimatedBackground />
      <main className="mx-auto flex min-h-screen max-w-6xl flex-col px-6 py-10">
        <header className="flex items-center justify-between">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary dark:text-accent">
            AI Learning
          </span>
          <div className="flex items-center gap-4">
            <ThemePicker />
            <ThemeToggle />
          </div>
        </header>

        <section className="mt-16 text-center">
          <h1 className="bg-brand-gradient bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-6xl">
            AI PERSONAL LEARNING ASSISTANT
          </h1>
          <p className="mt-5 text-lg text-slate-600 dark:text-slate-300">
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
            delay={0.1}
          />
          <LearningCard
            href="/theory"
            emoji="📚"
            iconName="book"
            title="THEORY QUESTIONS"
            description="Understand difficult academic concepts through simple explanations, diagrams, real-world examples, interactive games, and examinations."
            delay={0.25}
          />
        </section>

        <section className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <LearningCard
            href="/history"
            emoji="🕘"
            iconName="history"
            title="HISTORY"
            description="Revisit your previous questions, lessons and explanations."
            delay={0.35}
            compact
          />
          <LearningCard
            href="/games"
            emoji="🎮"
            iconName="gamepad"
            title="STUDY GAMES"
            description="Quick matching games that test your memory of key concepts."
            delay={0.45}
            compact
          />
          <LearningCard
            href="/syntax"
            emoji="⌨️"
            iconName="terminal"
            title="SYNTAX"
            description="Every topic for each language, with syntax, example and output."
            delay={0.55}
            compact
          />
          <LearningCard
            href="/code-games"
            emoji="🕹️"
            iconName="trophy"
            title="CODE GAMES"
            description="Coding challenges with lives, scores and streaks in every language."
            delay={0.65}
            compact
          />
        </section>

        <footer className="mt-12 text-center text-sm text-slate-500 dark:text-slate-400">
          Learn Smarter. Understand Better. Practice More.
        </footer>
      </main>
    </>
  );
}
