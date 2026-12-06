"use client";

import { LEVELS, type Level } from "@/types/learning";

type Props = {
  value: Level;
  onChange: (level: Level) => void;
};

export default function DifficultySelect({ value, onChange }: Props) {
  return (
    <div role="group" aria-label="Difficulty level" className="inline-flex rounded-full border border-slate-200 p-1 dark:border-white/10">
      {LEVELS.map((level) => (
        <button
          key={level.id}
          onClick={() => onChange(level.id)}
          title={level.description}
          className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
            value === level.id ? "bg-brand-gradient text-white shadow" : "text-slate-600 dark:text-slate-300"
          }`}
        >
          {level.label}
        </button>
      ))}
    </div>
  );
}
