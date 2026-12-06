"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Search, Trash2 } from "lucide-react";
import { loadHistory, deleteHistoryEntry, clearHistory, type HistoryEntry } from "@/lib/history";
import LessonView from "@/components/programming/LessonView";
import TheoryView from "@/components/theory/TheoryView";
import type { Lesson, TheoryLesson } from "@/types/learning";

type Filter = "all" | "programming" | "theory";

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "programming", label: "Programming" },
  { id: "theory", label: "Theory" },
];

export default function HistoryWorkspace() {
  const [entries, setEntries] = useState<HistoryEntry[]>([]);
  const [ready, setReady] = useState(false);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => {
    setEntries(loadHistory());
    setReady(true);
  }, []);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries.filter(
      (entry) =>
        (filter === "all" || entry.type === filter) && entry.question.toLowerCase().includes(q)
    );
  }, [entries, filter, query]);

  const opened = entries.find((entry) => entry.id === openId) ?? null;

  function remove(id: string) {
    deleteHistoryEntry(id);
    setEntries(loadHistory());
    if (openId === id) setOpenId(null);
  }

  function clearAll() {
    if (!window.confirm("Clear all learning history? This cannot be undone.")) return;
    clearHistory();
    setEntries([]);
    setOpenId(null);
  }

  return (
    <main className="mx-auto max-w-4xl space-y-8 px-6 py-10">
      <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-secondary dark:text-accent">
        <ArrowLeft size={16} /> Home
      </Link>

      <h1 className="text-3xl font-bold">Learning History</h1>

      {ready && entries.length === 0 && (
        <p className="text-slate-600 dark:text-slate-300">
          No history yet. Ask a programming or theory question and it will appear here.
        </p>
      )}

      {entries.length > 0 && (
        <>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex flex-1 items-center gap-2 rounded-full border border-slate-300 bg-white/70 px-4 py-2 dark:border-white/20 dark:bg-white/5">
              <Search size={16} />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search previous questions"
                className="w-full bg-transparent outline-none"
              />
            </div>
            {FILTERS.map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  filter === f.id ? "bg-brand-gradient text-white" : "border border-slate-300 dark:border-white/20"
                }`}
              >
                {f.label}
              </button>
            ))}
            <button onClick={clearAll} className="rounded-full border border-red-300 px-4 py-2 text-sm font-semibold text-red-600 dark:border-red-500/40 dark:text-red-400">
              Clear all
            </button>
          </div>

          <ul className="space-y-3">
            {visible.map((entry) => (
              <li
                key={entry.id}
                className={`flex items-center gap-3 rounded-2xl border p-4 transition ${
                  openId === entry.id ? "border-accent" : "border-slate-200 dark:border-white/10"
                } bg-white/70 dark:bg-white/5`}
              >
                <button onClick={() => setOpenId(entry.id)} className="flex-1 text-left">
                  <p className="font-semibold">{entry.question}</p>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    {entry.type === "programming" ? `Programming${entry.language ? ` · ${entry.language}` : ""}` : "Theory"} · {entry.level} · {new Date(entry.createdAt).toLocaleString()}
                  </p>
                </button>
                <button onClick={() => remove(entry.id)} aria-label="Delete this record" className="rounded-full p-2 text-slate-500 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/40">
                  <Trash2 size={16} />
                </button>
              </li>
            ))}
            {visible.length === 0 && <p className="text-slate-500">No records match your search.</p>}
          </ul>
        </>
      )}

      {opened && (
        <section className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white/70 p-5 dark:border-white/10 dark:bg-white/5">
            <p className="text-sm text-slate-500 dark:text-slate-400">Opened record</p>
            <p className="mt-1 text-lg font-semibold">{opened.question}</p>
          </div>
          {opened.type === "programming" ? (
            <LessonView lesson={opened.result as Lesson} language={opened.language ?? ""} telugu={opened.telugu} />
          ) : (
            <TheoryView lesson={opened.result as TheoryLesson} />
          )}
        </section>
      )}
    </main>
  );
}
