"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, RefreshCw } from "lucide-react";
import QuestionForm from "@/components/ui/QuestionForm";
import DifficultySelect from "@/components/ui/DifficultySelect";
import TeluguToggle from "@/components/ui/TeluguToggle";
import ErrorBanner from "@/components/ui/ErrorBanner";
import LoadingMessage from "@/components/ui/LoadingMessage";
import TheoryView from "./TheoryView";
import { postJson, messageOf } from "@/lib/client/api";
import { addHistoryEntry } from "@/lib/history";
import type { TheoryLesson, Level } from "@/types/learning";

const EXAMPLES = [
  "What is Artificial Intelligence?",
  "Explain DBMS normalization",
  "What is inheritance?",
  "Explain operating system processes",
  "What is Big Data Analytics?",
  "Explain machine learning",
];

const MARKS = [5, 10, 15, 20];

export default function TheoryWorkspace() {
  const [question, setQuestion] = useState("");
  const [level, setLevel] = useState<Level>("beginner");
  const [telugu, setTelugu] = useState(false);
  const [marks, setMarks] = useState(10);
  const [lesson, setLesson] = useState<TheoryLesson | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function generate(q: string) {
    setLoading(true);
    setError(null);
    try {
      const data = await postJson<TheoryLesson>("/api/theory/explain", { question: q, level, telugu, marks });
      setQuestion(q);
      setLesson(data);
      addHistoryEntry({ type: "theory", question: q, level, telugu, result: data });
    } catch (err) {
      setError(messageOf(err));
    } finally {
      setLoading(false);
    }
  }

  function reset() {
    setQuestion("");
    setLesson(null);
    setError(null);
  }

  const marksSelector = (
    <div role="group" aria-label="Answer marks" className="inline-flex rounded-full border border-slate-200 p-1 dark:border-white/10">
      {MARKS.map((m) => (
        <button
          key={m}
          onClick={() => setMarks(m)}
          className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
            marks === m ? "bg-brand-gradient text-white shadow" : "text-slate-600 dark:text-slate-300"
          }`}
        >
          {m} marks
        </button>
      ))}
    </div>
  );

  return (
    <main className="mx-auto max-w-4xl space-y-8 px-6 py-10">
      <div className="flex items-center justify-between">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-secondary dark:text-accent">
          <ArrowLeft size={16} /> Home
        </Link>
        {lesson && (
          <button onClick={reset} className="text-sm font-semibold text-secondary dark:text-accent">
            New question
          </button>
        )}
      </div>

      {!lesson && !loading && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-sm font-semibold text-slate-600 dark:text-slate-300">Answer length:</span>
            {marksSelector}
          </div>
          <QuestionForm
            title="What concept do you want to understand?"
            placeholder="e.g. Explain DBMS normalization"
            examples={EXAMPLES}
            loading={loading}
            onSubmit={generate}
          />
        </div>
      )}

      {error && <ErrorBanner message={error} />}
      {loading && <LoadingMessage text="Preparing your explanation..." />}

      {lesson && !loading && (
        <section className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white/70 p-5 dark:border-white/10 dark:bg-white/5">
            <p className="text-sm text-slate-500 dark:text-slate-400">Your question</p>
            <p className="mt-1 text-lg font-semibold">{question}</p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <DifficultySelect value={level} onChange={setLevel} />
            {marksSelector}
            <TeluguToggle checked={telugu} onChange={setTelugu} />
            <button
              onClick={() => generate(question)}
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold transition hover:bg-slate-100 dark:border-white/20 dark:hover:bg-white/10"
            >
              <RefreshCw size={14} /> Regenerate with these settings
            </button>
          </div>

          <TheoryView lesson={lesson} marks={marks} />
        </section>
      )}
    </main>
  );
}
