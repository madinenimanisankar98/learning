"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2 } from "lucide-react";
import QuestionForm from "@/components/ui/QuestionForm";
import ErrorBanner from "@/components/ui/ErrorBanner";
import LoadingMessage from "@/components/ui/LoadingMessage";
import { postJson, messageOf } from "@/lib/client/api";

type Option = { emoji: string; label: string; correct: boolean };
type Scene = { emoji: string; story: string; question: string; options: Option[] };
type GameData = { title: string; scenes: Scene[] };

const EXAMPLES = ["Counting 1 to 5", "Colours", "Animals and sounds", "Big and small", "Shapes"];

function speak(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 0.85;
  window.speechSynthesis.speak(utterance);
}

export default function KidsGame() {
  const [topic, setTopic] = useState("");
  const [game, setGame] = useState<GameData | null>(null);
  const [index, setIndex] = useState(0);
  const [stars, setStars] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [correct, setCorrect] = useState(false);
  const [finished, setFinished] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function start(newTopic: string) {
    setLoading(true);
    setError(null);
    try {
      const data = await postJson<GameData>("/api/kids/game", { topic: newTopic });
      const scenes = (data.scenes ?? []).filter((s) => s.options && s.options.length >= 2);
      if (scenes.length === 0) throw new Error("No game was created. Please try a different topic.");
      setTopic(newTopic);
      setGame({ title: data.title, scenes });
      setIndex(0);
      setStars(0);
      setChosen(null);
      setCorrect(false);
      setFinished(false);
      speak(`${scenes[0].story} ${scenes[0].question}`);
    } catch (err) {
      setError(messageOf(err));
    } finally {
      setLoading(false);
    }
  }

  function choose(i: number) {
    if (!game || correct) return;
    const option = game.scenes[index].options[i];
    setChosen(i);
    if (option.correct) {
      setCorrect(true);
      setStars((s) => s + 1);
      speak("Yay! Well done!");
    } else {
      speak("Oops! Try again.");
    }
  }

  function next() {
    if (!game) return;
    if (index + 1 < game.scenes.length) {
      const nextScene = game.scenes[index + 1];
      setIndex(index + 1);
      setChosen(null);
      setCorrect(false);
      speak(`${nextScene.story} ${nextScene.question}`);
    } else {
      setFinished(true);
      speak(`Great job! You earned ${stars} stars!`);
    }
  }

  if (!game) {
    return (
      <div className="space-y-6">
        <QuestionForm
          title="What do you want to learn today?"
          placeholder="e.g. Counting 1 to 5"
          examples={EXAMPLES}
          loading={loading}
          onSubmit={start}
        />
        {error && <ErrorBanner message={error} />}
        {loading && <LoadingMessage text="Making your fun game..." />}
      </div>
    );
  }

  if (finished) {
    return (
      <div className="space-y-6 text-center">
        <motion.div
          animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-9xl"
        >
          🏆
        </motion.div>
        <h2 className="text-4xl font-extrabold">Super job!</h2>
        <p className="text-2xl">
          {"⭐".repeat(stars)} You got {stars} out of {game.scenes.length}
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <button
            onClick={() => start(topic)}
            className="rounded-full bg-brand-gradient px-8 py-3 text-xl font-bold text-white shadow"
          >
            Play again
          </button>
          <button
            onClick={() => setGame(null)}
            className="rounded-full border border-slate-300 px-8 py-3 text-xl font-bold dark:border-white/20"
          >
            Another topic
          </button>
        </div>
      </div>
    );
  }

  const scene = game.scenes[index];
  const progress = ((index + (correct ? 1 : 0)) / game.scenes.length) * 100;

  return (
    <div className="space-y-6 text-center">
      <div className="flex items-center justify-between">
        <p className="font-semibold">{game.title}</p>
        <p className="text-xl font-bold">
          {"⭐".repeat(stars)} {stars}
        </p>
      </div>

      <div className="h-3 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
        <motion.div className="h-full bg-brand-gradient" animate={{ width: `${progress}%` }} transition={{ duration: 0.5 }} />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -60 }}
          className="space-y-6"
        >
          <motion.div
            animate={{ y: [0, -24, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            className="text-9xl"
          >
            {scene.emoji}
          </motion.div>

          <div className="rounded-3xl bg-white/80 p-6 text-2xl font-semibold shadow dark:bg-white/10">{scene.story}</div>
          <p className="text-xl">{scene.question}</p>

          <button
            onClick={() => speak(`${scene.story} ${scene.question}`)}
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 font-semibold dark:border-white/20"
          >
            <Volume2 size={18} /> Listen
          </button>

          <div className="grid gap-4 sm:grid-cols-3">
            {scene.options.map((option, i) => {
              const wrongPick = chosen === i && !correct && !option.correct;
              const rightPick = chosen === i && correct;
              return (
                <motion.button
                  key={`${index}-${i}`}
                  onClick={() => choose(i)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  animate={
                    wrongPick ? { x: [0, -12, 12, -12, 12, 0] } : rightPick ? { scale: [1, 1.15, 1] } : { x: 0 }
                  }
                  transition={{ duration: 0.5 }}
                  className={`rounded-3xl border-4 p-6 text-xl font-bold transition ${
                    rightPick
                      ? "border-green-500 bg-green-100 dark:bg-green-900/40"
                      : wrongPick
                      ? "border-red-400 bg-red-100 dark:bg-red-900/40"
                      : "border-accent bg-white/80 dark:bg-white/5"
                  }`}
                >
                  <div className="text-6xl">{option.emoji}</div>
                  <div className="mt-2">{option.label}</div>
                </motion.button>
              );
            })}
          </div>

          {correct && (
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="space-y-4">
              <p className="text-3xl font-extrabold text-green-600 dark:text-green-400">⭐ Great job! ⭐</p>
              <button
                onClick={next}
                className="rounded-full bg-brand-gradient px-8 py-3 text-xl font-bold text-white shadow"
              >
                {index + 1 < game.scenes.length ? "Next" : "See my stars"}
              </button>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>

      {error && <ErrorBanner message={error} />}
      <button onClick={() => setGame(null)} className="text-sm font-semibold text-secondary dark:text-accent">
        Choose another topic
      </button>
    </div>
  );
}
