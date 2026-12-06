"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Code2, BookOpen, History, Gamepad2, Terminal, Smile, Trophy } from "lucide-react";

// Icons are looked up here, on the client, so functions never cross the server/client boundary.
const icons = {
  code: Code2,
  book: BookOpen,
  history: History,
  gamepad: Gamepad2,
  terminal: Terminal,
  smile: Smile,
  trophy: Trophy,
};

type Props = {
  href: string;
  title: string;
  description: string;
  iconName: keyof typeof icons;
  emoji: string;
  delay?: number;
  compact?: boolean;
};

export default function LearningCard({ href, title, description, iconName, emoji, delay = 0, compact = false }: Props) {
  const Icon = icons[iconName];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -8 }}
      className="h-full"
    >
      <Link
        href={href}
        className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/60 bg-white/70 shadow-lg backdrop-blur transition hover:shadow-2xl dark:border-white/10 dark:bg-white/5 ${
          compact ? "p-5" : "p-8"
        }`}
      >
        <div className="absolute inset-x-0 top-0 h-1 bg-brand-gradient" />
        <div
          className={`mb-4 flex items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-md ${
            compact ? "h-10 w-10" : "mb-6 h-14 w-14"
          }`}
        >
          <Icon size={compact ? 20 : 28} />
        </div>
        <h2 className={`mb-2 font-bold ${compact ? "text-lg" : "text-2xl"}`}>
          <span className="mr-2">{emoji}</span>
          {title}
        </h2>
        <p className={`flex-1 leading-relaxed text-slate-600 dark:text-slate-300 ${compact ? "text-sm" : ""}`}>{description}</p>
        {!compact && (
          <span className="mt-6 inline-flex items-center text-sm font-semibold text-secondary transition group-hover:translate-x-1 dark:text-accent">
            Start learning →
          </span>
        )}
      </Link>
    </motion.div>
  );
}
