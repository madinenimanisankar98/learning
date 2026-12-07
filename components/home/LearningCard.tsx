"use client";

import Link from "next/link";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Code2, BookOpen, History, Gamepad2, Terminal, Trophy } from "lucide-react";
import type { MouseEvent } from "react";

// Icons are looked up here, on the client, so functions never cross the server/client boundary.
const icons = {
  code: Code2,
  book: BookOpen,
  history: History,
  gamepad: Gamepad2,
  terminal: Terminal,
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
  const reduce = useReducedMotion();

  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const tiltX: MotionValue<number> = useSpring(useTransform(my, [0, 1], [7, -7]), { stiffness: 180, damping: 18 });
  const tiltY: MotionValue<number> = useSpring(useTransform(mx, [0, 1], [-7, 7]), { stiffness: 180, damping: 18 });

  function handleMove(e: MouseEvent<HTMLDivElement>) {
    if (reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mx.set(x / rect.width);
    my.set(y / rect.height);
    e.currentTarget.style.setProperty("--sx", `${x}px`);
    e.currentTarget.style.setProperty("--sy", `${y}px`);
  }

  function handleLeave() {
    mx.set(0.5);
    my.set(0.5);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
      style={{ perspective: 900 }}
    >
      <motion.div
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ rotateX: tiltX, rotateY: tiltY, transformStyle: "preserve-3d" }}
        className="h-full"
      >
        <Link
          href={href}
          className={`group sheen relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/60 bg-white/70 shadow-xl backdrop-blur-md transition-shadow duration-500 hover:shadow-2xl dark:border-white/10 dark:bg-white/5 ${
            compact ? "p-5" : "p-8"
          }`}
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{
              background:
                "radial-gradient(240px circle at var(--sx, 50%) var(--sy, 50%), rgb(var(--accent) / 0.2), transparent 70%)",
            }}
          />
          <div className="absolute inset-x-0 top-0 h-1 bg-brand-gradient" />

          <div
            className={`mb-4 flex items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-md transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3 ${
              compact ? "h-10 w-10" : "mb-6 h-14 w-14"
            }`}
          >
            <Icon size={compact ? 20 : 28} />
          </div>

          <h2 className={`mb-2 font-bold ${compact ? "text-lg" : "text-2xl"}`}>
            <span className="mr-2">{emoji}</span>
            {title}
          </h2>
          <p className={`flex-1 leading-relaxed text-slate-600 dark:text-slate-300 ${compact ? "text-sm" : ""}`}>
            {description}
          </p>
          {!compact && (
            <span className="mt-6 inline-flex items-center text-sm font-semibold tracking-wide text-secondary transition-transform duration-300 group-hover:translate-x-2 dark:text-accent">
              Start learning →
            </span>
          )}
        </Link>
      </motion.div>
    </motion.div>
  );
}
