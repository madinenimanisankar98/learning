"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, RefreshCw } from "lucide-react";
import QuestionForm from "@/components/ui/QuestionForm";
import DifficultySelect from "@/components/ui/DifficultySelect";
import TeluguToggle from "@/components/ui/TeluguToggle";
import ErrorBanner from "@/components/ui/ErrorBanner";
import LoadingMessage from "@/components/ui/LoadingMessage";
import LanguageCards from "./LanguageCards";
import LessonView from "./LessonView";
import { postJson, messageOf } from "@/lib/client/api";
import { addHistoryEntry } from "@/lib/history";
import type { Lesson, LanguageOption, Level } from "@/types/learning";

const EXAMPLES = [
  "Write a program to find factorial",
  "Explain inheritance in Java",
  "Write Python code to reverse a string",
  "Implement binary search",
  "Write a program to check prime numbers",
];

const C_OPTION: LanguageOption = {
  id: "c",
  name: "C",
  icon: "🔧",
  reason: "Shows how programs work close to the computer, so it is great for learning the basics.",
};

// Every programming question always offers C as a choice.
function ensureC(list: LanguageOption[]): LanguageOption[] {
  return list.some((l) => l.id === "c" || l.name.toLowerCase() === "c") ? list : [...list, C_OPTION];
}

type Step = "ask" | "pick" | "lesson";

type LanguagesResponse = { interpretation: string; languages: LanguageOption[] };

export default function ProgrammingWorkspace() {
  const [step, setStep] = useState<Step>("ask");
  const [question, setQuestion] = useState("");
  const [interpretation, setInterpretation] = useState("");
  const [languages, setLanguages] = useState<LanguageOption[]>([]);
  const [selected, setSelected] = useState<LanguageOption | null>(null);
  const [level, setLevel] = useState<Level>("beginner");
  const [telugu, setTelugu] = useState(false);
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleAsk(q: string) {
    setLoading(true);
    setError(null);
    try {
      const data = await postJson<LanguagesResponse>("/api/programming/languages", { question: q });
      setQuestion(q);
      setInterpretation(data.interpretation ?? "");
      setLanguages(ensureC(data.languages ?? []));
      setSelected(null);
      setLesson(null);
      setStep("pick");
    } catch (err) {
      setError(messageOf(err));
    } finally {
      setLoading(false);
    }
  }

  async function handleGenerate() {
    if (!selected) return;
    setLoading(true);
    setError(null);
    try {
      const data = await postJson<Lesson>("/api/programming/lesson", {
        question,
        language: selected.name,
        level,
        telugu,
      });
      setLesson(data);
      setStep("lesson");
      addHistoryEntry({ type: "programming", question, language: selected.name, level, telugu, result: data });
    } catch (err) {
      setError(messageOf(err));
    } finally {
      setLoading(false);
    }
  }

  function reset() {
    setStep("ask");
    setQuestion("");
    setInterpretation("");
    setLanguages([]);
    setSelected(null);
    setLesson(null);
    setError(null);
  }

  return (
    <main className="mx-auto max-w-4xl space-y-8 px-6 py-10">
      <div className="flex items-center justify-between">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-secondary dark:text-accent">
          <ArrowLeft size={16} /> Home
        </Link>
        {step !== "ask" && (
          <button onClick={reset} className="text-sm font-semibold text-secondary dark:text-accent">
            New question
          </button>
        )}
      </div>

      {step === "ask" && (
        <QuestionForm
          title="What programming problem do you want to solve?"
          placeholder="e.g. Write a program to find factorial"
          examples={EXAMPLES}
          loading={loading}
          onSubmit={handleAsk}
        />
      )}

      {step !== "ask" && (
        <div className="rounded-2xl border border-slate-200 bg-white/70 p-5 dark:border-white/10 dark:bg-white/5">
          <p className="text-sm text-slate-500 dark:text-slate-400">Your question</p>
          <p className="mt-1 text-lg font-semibold">{question}</p>
        </div>
      )}

      {error && <ErrorBanner message={error} />}
      {loading && <LoadingMessage text={step === "ask" ? "Analysing your question..." : "Preparing your lesson..."} />}

      {step === "pick" && !loading && (
        <section className="space-y-6">
          {interpretation && <p className="text-slate-600 dark:text-slate-300">{interpretation}</p>}
          <h2 className="text-xl font-bold">Choose a programming language</h2>
          {languages.length === 0 ? (
            <p className="text-slate-600 dark:text-slate-300">
              No suitable languages were found. Try rephrasing your question.
            </p>
          ) : (
            <LanguageCards languages={languages} selectedId={selected?.id ?? null} onSelect={setSelected} />
          )}

          <div className="flex flex-wrap items-center gap-4">
            <DifficultySelect value={level} onChange={setLevel} />
            <TeluguToggle checked={telugu} onChange={setTelugu} />
          </div>

          <button
            onClick={handleGenerate}
            disabled={!selected}
            className="rounded-full bg-brand-gradient px-6 py-2.5 font-semibold text-white shadow transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Generate lesson
          </button>
        </section>
      )}

      {step === "lesson" && lesson && !loading && (
        <section className="space-y-6">
          <div className="flex flex-wrap items-center gap-4">
            <DifficultySelect value={level} onChange={setLevel} />
            <TeluguToggle checked={telugu} onChange={setTelugu} />
            <button
              onClick={handleGenerate}
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold transition hover:bg-slate-100 dark:border-white/20 dark:hover:bg-white/10"
            >
              <RefreshCw size={14} /> Regenerate with these settings
            </button>
          </div>
          <LessonView key={lesson.code} lesson={lesson} language={selected?.name ?? ""} telugu={telugu} />
        </section>
      )}
    </main>
  );
}
