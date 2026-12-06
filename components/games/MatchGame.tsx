"use client";

import { useState } from "react";
import { RefreshCw } from "lucide-react";
import QuestionForm from "@/components/ui/QuestionForm";
import DifficultySelect from "@/components/ui/DifficultySelect";
import ErrorBanner from "@/components/ui/ErrorBanner";
import LoadingMessage from "@/components/ui/LoadingMessage";
import { postJson, messageOf } from "@/lib/client/api";
import type { Level } from "@/types/learning";

type Pair = { term: string; definition: string };

const EXAMPLES = ["Database normalization", "Object-oriented programming", "Operating system processes", "Machine learning"];

function shuffle<T>(items: T[]): T[] {
  return [...items].sort(() => Math.random() - 0.5);
}

export default function MatchGame() {
  const [topic, setTopic] = useState("");
  const [level, setLevel] = useState<Level>("beginner");
  const [pairs, setPairs] = useState<Pair[]>([]);
  const [terms, setTerms] = useState<string[]>([]);
  const [definitions, setDefinitions] = useState<string[]>([]);
  const [picked, setPicked] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [wrong, setWrong] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function start(newTopic: string) {
    setLoading(true);
    setError(null);
    try {
      const data = await postJson<{ pairs: Pair[] }>("/api/games/match", { topic: newTopic, level });
      const valid = (data.pairs ?? []).filter((p) => p.term && p.definition);
      setTopic(newTopic);
      setPairs(valid);
      setTerms(shuffle(valid.map((p) => p.term)));
      setDefinitions(shuffle(valid.map((p) => p.definition)));
      setPicked(null);
      setMatched([]);
      setWrong(0);
      setFeedback("Pick a term, then pick its definition.");
    } catch (err) {
      setError(messageOf(err));
    } finally {
      setLoading(false);
    }
  }

  function chooseDefinition(definition: string) {
    if (!picked) {
      setFeedback("Pick a term first.");
      return;
    }
    const pair = pairs.find((p) => p.term === picked);
    if (pair && pair.definition === definition) {
      setMatched((list) => [...list, picked]);
      setPicked(null);
      setFeedback("Correct!");
    } else {
      setWrong((count) => count + 1);
      setFeedback(`Not quite. Try another definition for "${picked}".`);
    }
  }

  const finished = pairs.length > 0 && matched.length === pairs.length;
  const accuracy = pairs.length + wrong === 0 ? 0 : Math.round((pairs.length / (pairs.length + wrong)) * 100);
  const matchedDefinitions = pairs.filter((p) => matched.includes(p.term)).map((p) => p.definition);

  if (pairs.length === 0) {
    return (
      <div className="space-y-6">
        <QuestionForm
          title="Match the concept"
          placeholder="e.g. Database normalization"
          examples={EXAMPLES}
          loading={loading}
          onSubmit={(t) => start(t)}
        />
        <DifficultySelect value={level} onChange={setLevel} />
        {error && <ErrorBanner message={error} />}
        {loading && <LoadingMessage text="Creating your matching game..." />}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">Topic</p>
          <p className="text-lg font-semibold">{topic}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <DifficultySelect value={level} onChange={setLevel} />
          <button
            onClick={() => start(topic)}
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold transition hover:bg-slate-100 dark:border-white/20 dark:hover:bg-white/10"
          >
            <RefreshCw size={14} /> New round
          </button>
          <button onClick={() => setPairs([])} className="text-sm font-semibold text-secondary dark:text-accent">
            Change topic
          </button>
        </div>
      </div>

      {error && <ErrorBanner message={error} />}

      {finished ? (
        <div className="rounded-3xl border border-white/60 bg-white/70 p-8 text-center shadow-lg dark:border-white/10 dark:bg-white/5">
          <h2 className="text-2xl font-bold">Round complete</h2>
          <p className="mt-2 text-slate-600 dark:text-slate-300">
            You matched {pairs.length} of {pairs.length} with {wrong} wrong {wrong === 1 ? "attempt" : "attempts"}. Accuracy: {accuracy}%.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-3">
            <h2 className="font-semibold">Terms</h2>
            {terms.map((term) => {
              const done = matched.includes(term);
              const active = picked === term;
              return (
                <button
                  key={term}
                  disabled={done}
                  onClick={() => setPicked(term)}
                  className={`w-full rounded-2xl border p-4 text-left font-semibold transition ${
                    done
                      ? "border-green-400 bg-green-50 text-green-700 dark:bg-green-950/30 dark:text-green-300"
                      : active
                      ? "border-accent ring-2 ring-accent"
                      : "border-slate-200 bg-white/70 hover:border-accent dark:border-white/10 dark:bg-white/5"
                  }`}
                >
                  {term}
                </button>
              );
            })}
          </div>
          <div className="space-y-3">
            <h2 className="font-semibold">Definitions</h2>
            {definitions.map((definition) => {
              const done = matchedDefinitions.includes(definition);
              return (
                <button
                  key={definition}
                  disabled={done}
                  onClick={() => chooseDefinition(definition)}
                  className={`w-full rounded-2xl border p-4 text-left text-sm transition ${
                    done
                      ? "border-green-400 bg-green-50 text-green-700 dark:bg-green-950/30 dark:text-green-300"
                      : "border-slate-200 bg-white/70 hover:border-secondary dark:border-white/10 dark:bg-white/5"
                  }`}
                >
                  {definition}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {!finished && feedback && <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">{feedback}</p>}
    </div>
  );
}
