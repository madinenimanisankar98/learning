"use client";

import type { LanguageOption } from "@/types/learning";

type Props = {
  languages: LanguageOption[];
  selectedId: string | null;
  onSelect: (language: LanguageOption) => void;
};

export default function LanguageCards({ languages, selectedId, onSelect }: Props) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {languages.map((language) => {
        const active = language.id === selectedId;
        return (
          <button
            key={language.id}
            onClick={() => onSelect(language)}
            className={`rounded-2xl border bg-white/70 p-5 text-left transition hover:-translate-y-1 hover:shadow-lg dark:bg-white/5 ${
              active ? "border-accent ring-2 ring-accent" : "border-slate-200 dark:border-white/10"
            }`}
          >
            <div className="text-3xl">{language.icon}</div>
            <h3 className="mt-2 text-lg font-bold">{language.name}</h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{language.reason}</p>
          </button>
        );
      })}
    </div>
  );
}
