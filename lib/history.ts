import type { Level, Lesson, TheoryLesson } from "@/types/learning";

// Temporary browser storage. Phase 3 moves this to Supabase so history follows the user across devices.

export type HistoryEntry = {
  id: string;
  type: "programming" | "theory";
  question: string;
  language?: string;
  level: Level;
  telugu: boolean;
  createdAt: string;
  result: Lesson | TheoryLesson;
};

const KEY = "learning-history-v1";
const MAX_ENTRIES = 100;

export function loadHistory(): HistoryEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as HistoryEntry[]) : [];
  } catch {
    return [];
  }
}

function saveHistory(entries: HistoryEntry[]) {
  window.localStorage.setItem(KEY, JSON.stringify(entries));
}

export function addHistoryEntry(entry: Omit<HistoryEntry, "id" | "createdAt">) {
  const next: HistoryEntry = {
    ...entry,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };
  saveHistory([next, ...loadHistory()].slice(0, MAX_ENTRIES));
}

export function deleteHistoryEntry(id: string) {
  saveHistory(loadHistory().filter((entry) => entry.id !== id));
}

export function clearHistory() {
  window.localStorage.removeItem(KEY);
}
