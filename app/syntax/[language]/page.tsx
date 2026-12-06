import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import SyntaxWorkspace from "@/components/syntax/SyntaxWorkspace";
import { findLanguage } from "@/lib/languages";

export default function LanguageSyntaxPage({ params }: { params: { language: string } }) {
  const language = findLanguage(params.language);
  if (!language) notFound();

  return (
    <main className="mx-auto max-w-4xl space-y-8 px-6 py-10">
      <Link href="/syntax" className="inline-flex items-center gap-2 text-sm font-semibold text-secondary dark:text-accent">
        <ArrowLeft size={16} /> All languages
      </Link>
      <div>
        <h1 className="text-3xl font-bold">
          <span className="mr-2">{language.icon}</span>
          {language.name} Syntax
        </h1>
        <p className="mt-2 text-slate-600 dark:text-slate-300">Pick a topic to see the syntax with examples.</p>
      </div>
      <SyntaxWorkspace name={language.name} />
    </main>
  );
}
