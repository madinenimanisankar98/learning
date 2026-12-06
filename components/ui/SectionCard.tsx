import type { ReactNode } from "react";

export default function SectionCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-3xl border border-white/60 bg-white/70 p-6 shadow-lg backdrop-blur dark:border-white/10 dark:bg-white/5">
      <h2 className="mb-4 text-xl font-bold">{title}</h2>
      {children}
    </section>
  );
}

export function BulletList({ items, ordered = false }: { items: string[]; ordered?: boolean }) {
  const list = items ?? [];
  const className = ordered ? "list-decimal space-y-2 pl-5" : "list-disc space-y-2 pl-5";
  const Tag = ordered ? "ol" : "ul";
  return (
    <Tag className={`${className} text-slate-700 dark:text-slate-200`}>
      {list.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </Tag>
  );
}
