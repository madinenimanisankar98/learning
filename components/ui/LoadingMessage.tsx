"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const TIPS = [
  "Take a slow breath. Good answers take a moment.",
  "Breathe in... and out. Your lesson is on its way.",
  "Every expert once started with a single question.",
];

export default function LoadingMessage({ text }: { text: string }) {
  const reduce = useReducedMotion();
  const [tip, setTip] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTip((t) => (t + 1) % TIPS.length), 4000);
    return () => clearInterval(id);
  }, []);

  return (
    <div role="status" aria-live="polite" className="flex flex-col items-center gap-4 py-8 text-center">
      <div className="relative flex h-28 w-28 items-center justify-center">
        <motion.div
          className="absolute inset-0 rounded-full bg-brand-gradient blur-xl"
          animate={reduce ? undefined : { scale: [1, 1.3, 1], opacity: [0.25, 0.45, 0.25] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="h-16 w-16 rounded-full bg-brand-gradient shadow-lg"
          animate={reduce ? undefined : { scale: [1, 1.15, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute inset-0"
          animate={reduce ? undefined : { rotate: 360 }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        >
          <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full bg-accent" />
        </motion.div>
      </div>

      <p className="text-lg font-semibold text-slate-700 dark:text-slate-200">{text}</p>
      <motion.p
        key={tip}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="text-sm text-slate-500 dark:text-slate-400"
      >
        {TIPS[tip]}
      </motion.p>
    </div>
  );
}
