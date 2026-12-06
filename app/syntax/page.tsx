import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { LANGUAGES } from "@/lib/languages";

export default function SyntaxIndexPage() {
  return (
    <main className="mx-auto max-w-4xl space-y-8 px-6 py-10">
      <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-secondary dark:text-accent">
        <ArrowLeft size={16} /> Home
      </Link>
      <div>
        <h1 className="text-3xl font-bold">Syntax Reference</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-300">Choose a language to see its syntax, topic by topic.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {LANGUAGES.map((language) => (
          <Link
            key={language.slug}
            href={`/syntax/${language.slug}`}
            className="rounded-2xl border border-white/60 bg-white/70 p-5 shadow transition hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-white/5"
          >
            <div className="text-3xl">{language.icon}</div>
            <h2 className="mt-2 text-lg font-bold">{language.name}</h2>
          </Link>
        ))}
      </div>
    </main>
  );
}
