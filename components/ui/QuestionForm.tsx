"use client";

import { useState } from "react";
import { Send, Eraser } from "lucide-react";

type Props = {
  title: string;
  placeholder: string;
  examples: string[];
  loading: boolean;
  onSubmit: (question: string) => void;
};

export default function QuestionForm({ title, placeholder, examples, loading, onSubmit }: Props) {
  const [value, setValue] = useState("");
  const trimmed = value.trim();

  return (
    <div className="rounded-3xl border border-white/60 bg-white/70 p-6 shadow-lg backdrop-blur dark:border-white/10 dark:bg-white/5">
      <h1 className="mb-4 text-2xl font-bold sm:text-3xl">{title}</h1>
      <textarea
        value={value}
        onChange={(e) => setValue(e.target.value)}
        maxLength={500}
        rows={4}
        placeholder={placeholder}
        className="w-full resize-none rounded-2xl border border-slate-200 bg-white p-4 text-base outline-none focus:ring-2 focus:ring-accent dark:border-white/10 dark:bg-navy"
      />
      <div className="mt-2 text-right text-xs text-slate-500">{value.length}/500</div>

      <div className="mt-4 flex flex-wrap gap-3">
        <button
          onClick={() => trimmed && onSubmit(trimmed)}
          disabled={!trimmed || loading}
          className="inline-flex items-center gap-2 rounded-full bg-brand-gradient px-6 py-2.5 font-semibold text-white shadow transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Send size={16} /> Submit
        </button>
        <button
          onClick={() => setValue("")}
          className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-6 py-2.5 font-semibold transition hover:bg-slate-100 dark:border-white/20 dark:hover:bg-white/10"
        >
          <Eraser size={16} /> Clear
        </button>
      </div>

      <div className="mt-6">
        <p className="mb-2 text-sm font-semibold text-slate-500 dark:text-slate-400">Try an example:</p>
        <div className="flex flex-wrap gap-2">
          {examples.map((example) => (
            <button
              key={example}
              onClick={() => setValue(example)}
              className="rounded-full border border-slate-200 px-3 py-1 text-sm transition hover:border-accent hover:text-accent dark:border-white/10"
            >
              {example}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
