"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Flame } from "lucide-react";
import QuestionForm from "@/components/ui/QuestionForm";
import DifficultySelect from "@/components/ui/DifficultySelect";
import ErrorBanner from "@/components/ui/ErrorBanner";
import LoadingMessage from "@/components/ui/LoadingMessage";
import { postJson, messageOf } from "@/lib/client/api";
import { LANGUAGES } from "@/lib/languages";
import type { Level } from "@/types/learning";

type Option = { label: string; correct: boolean };
type Round = {
  type: "predict" | "bug" | "blank";
  question: string;
  code: string;
  options: Option[];
  explanation: string;
};
type GameData = { title: string; rounds: Round[] };

const TYPE_LABEL: Record<Round["type"], string> = {
  predict: "Predict the output",
  bug: "Find the bug",
  blank: "Fill in the blank",
};

const TOPIC_EXAMPLES = ["Loops", "Functions", "Variables", "Conditions", "Lists or arrays", "Strings"];
const MAX_LIVES = 3;

export default function CodeGame() {
  const [language, setLanguage] = useState<string | null>(null);
  const [topic, setTopic] = useState("");
  const [level, setLevel] = useState<Level>("beginner");
  const [game, setGame] = useState<GameData | null>(null);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [lives, setLives] = useState(MAX_LIVES);
  const [chosen, setChosen] = useState<number | null>(null);
  const [over, setOver] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const round = game ? game.rounds[index] : undefined;
  const answered = chosen !== null;
  const wasCorrect = chosen !== null && round !== undefined && round.options[chosen]?.correct === true;
  const finished = game !== null && index >= game.rounds.length;

  async function start(t: string) {
    if (!language) return;
    setLoading(true);
    setError(null);
    try {
      const data = await postJson<GameData>("/api/games/code", { language, topic: t, level });
      const rounds = (data.rounds ?? []).filter(
        (r) => r.options && r.options.length >= 2 && r.options.filter((o) => o.correct).length === 1
      );
      if (rounds.length === 0) throw new Error("No challenge was created. Please try another topic.");
      setTopic(t);
      setGame({ title: data.title, rounds });
      setIndex(0);
      setScore(0);
      setStreak(0);
      setLives(MAX_LIVES);
      setChosen(null);
      setOver(false);
    } catch (err) {
      setError(messageOf(err));
    } finally {
      setLoading(false);
    }
  }

  function choose(i: number) {
    if (!round || chosen !== null) return;
    setChosen(i);
    if (round.options[i].correct) {
      setScore((s) => s + 10 + streak * 2);
      setStreak((s) => s + 1);
    } else {
      setLives((l) => l - 1);
      setStreak(0);
    }
  }

  function next() {
    if (!game) return;
    if (lives <= 0) {
      setOver(true);
      return;
    }
    setIndex((i) => i + 1);
    setChosen(null);
  }

  function reset() {
    setGame(null);
    setOver(false);
    setError(null);
  }

  function changeLanguage() {
    reset();
    setLanguage(null);
  }

  if (!language) {
    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold">Pick a language</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {LANGUAGES.map((l) => (
            <button
              key={l.slug}
              onClick={() => setLanguage(l.name)}
              className="rounded-2xl border border-white/60 bg-white/70 p-5 text-center shadow transition hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-white/5"
            >
              <div className="text-4xl">{l.icon}</div>
              <div className="mt-2 font-bold">{l.name}</div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (!game) {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-lg font-semibold">Language: {language}</p>
          <button onClick={changeLanguage} className="text-sm font-semibold text-secondary dark:text-accent">
            Change language
          </button>
        </div>
        <DifficultySelect value={level} onChange={setLevel} />
        <QuestionForm
          title="Choose a topic for your challenge"
          placeholder="e.g. Loops"
          examples={TOPIC_EXAMPLES}
          loading={loading}
          onSubmit={start}
        />
        {loading && <LoadingMessage text={`Building your ${language} challenge...`} />}
        {error && <ErrorBanner message={error} />}
      </div>
    );
  }

  if (over) {
    return (
      <div className="space-y-6 text-center">
        <div className="text-8xl">💔</div>
        <h2 className="text-3xl font-extrabold">Game over</h2>
        <p className="text-xl">Score: {score}</p>
        <div className="flex flex-wrap justify-center gap-4">
          <button onClick={() => start(topic)} className="rounded-full bg-brand-gradient px-8 py-3 font-bold text-white shadow">
            Try again
          </button>
          <button onClick={reset} className="rounded-full border border-slate-300 px-8 py-3 font-bold dark:border-white/20">
            Another topic
          </button>
        </div>
      </div>
    );
  }

  if (finished) {
    return (
      <div className="space-y-6 text-center">
        <motion.div
          animate={{ scale: [1, 1.2, 1], rotate: [0, 8, -8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-8xl"
        >
          🏆
        </motion.div>
        <h2 className="text-3xl font-extrabold">Challenge complete!</h2>
        <p className="text-xl">Final score: {score}</p>
        <div className="flex flex-wrap justify-center gap-4">
          <button onClick={() => start(topic)} className="rounded-full bg-brand-gradient px-8 py-3 font-bold text-white shadow">
            Play again
          </button>
          <button onClick={reset} className="rounded-full border border-slate-300 px-8 py-3 font-bold dark:border-white/20">
            Another topic
          </button>
        </div>
      </div>
    );
  }

  if (!round) return null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-1">
          {Array.from({ length: MAX_LIVES }).map((_, i) => (
            <Heart key={i} size={22} className={i < lives ? "fill-red-500 text-red-500" : "text-slate-400"} />
          ))}
        </div>
        <p className="text-xl font-bold">Score {score}</p>
        <p className={`inline-flex items-center gap-1 font-bold ${streak >= 2 ? "text-orange-500" : "text-slate-500"}`}>
          <Flame size={18} /> Streak {streak}
        </p>
      </div>

      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
        <motion.div
          className="h-full bg-brand-gradient"
          animate={{ width: `${(index / game.rounds.length) * 100}%` }}
          transition={{ duration: 0.4 }}
        />
      </div>

      <p className="text-sm font-semibold text-secondary dark:text-accent">
        Round {index + 1} of {game.rounds.length} · {TYPE_LABEL[round.type]}
      </p>

      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -40 }}
          className="space-y-6"
        >
          <p className="text-xl font-semibold">{round.question}</p>
          <pre className="overflow-x-auto rounded-2xl bg-slate-950 p-5 text-left font-mono text-sm text-green-300">
            {round.code}
          </pre>

          <div className="grid gap-3 sm:grid-cols-2">
            {round.options.map((option, i) => {
              const isChosen = chosen === i;
              const shake = isChosen && !option.correct;
              const highlightCorrect = answered && option.correct;
              return (
                <motion.button
                  key={`${index}-${i}`}
                  onClick={() => choose(i)}
                  disabled={answered}
                  whileHover={!answered ? { scale: 1.03 } : undefined}
                  whileTap={!answered ? { scale: 0.97 } : undefined}
                  animate={shake ? { x: [0, -10, 10, -10, 10, 0] } : isChosen ? { scale: [1, 1.08, 1] } : { x: 0 }}
                  transition={{ duration: 0.5 }}
                  className={`rounded-2xl border-2 p-4 text-left font-mono text-base transition disabled:cursor-default ${
                    highlightCorrect
                      ? "border-green-500 bg-green-100 dark:bg-green-900/40"
                      : shake
                      ? "border-red-400 bg-red-100 dark:bg-red-900/40"
                      : "border-accent bg-white/80 dark:bg-white/5"
                  }`}
                >
                  {option.label}
                </motion.button>
              );
            })}
          </div>

          {answered && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4 rounded-2xl border border-slate-200 bg-white/70 p-5 dark:border-white/10 dark:bg-white/5"
            >
              <p className={`text-xl font-bold ${wasCorrect ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}>
                {wasCorrect ? "🎉 Correct!" : "❌ Not quite. You lost a life."}
              </p>
              <p className="text-slate-700 dark:text-slate-200">{round.explanation}</p>
              <button onClick={next} className="rounded-full bg-brand-gradient px-6 py-2.5 font-semibold text-white shadow">
                {lives <= 0 ? "See result" : index + 1 < game.rounds.length ? "Next round" : "Finish"}
              </button>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>

      {error && <ErrorBanner message={error} />}
      <button onClick={changeLanguage} className="text-sm font-semibold text-secondary dark:text-accent">
        Change language or topic
      </button>
    </div>
  );
}
