"use client";

import { useState } from "react";
import ErrorBanner from "@/components/ui/ErrorBanner";
import LoadingMessage from "@/components/ui/LoadingMessage";
import SectionCard from "@/components/ui/SectionCard";
import CodeBlock from "@/components/programming/CodeBlock";
import { postJson, messageOf } from "@/lib/client/api";
import { extensionFor } from "@/lib/languages";
import { SYNTAX_TOPICS } from "@/lib/syntaxTopics";

type Sheet = {
  syntax: string;
  code: string;
  output: string;
  explanation: string;
  tip: string;
};

export default function SyntaxWorkspace({ name }: { name: string }) {
  const [topic, setTopic] = useState<string | null>(null);
  const [sheet, setSheet] = useState<Sheet | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function load(newTopic: string) {
    setTopic(newTopic);
    setLoading(true);
    setError(null);
    setSheet(null);
    try {
      const data = await postJson<Sheet>("/api/syntax", { language: name, topic: newTopic });
      setSheet(data);
    } catch (err) {
      setError(messageOf(err));
    } finally {
      setLoading(false);
    }
  }

  const fileExt = extensionFor(name);

  return (
    <div className="space-y-8">
      <div>
        <p className="mb-3 text-sm font-semibold text-slate-500 dark:text-slate-400">
          All {SYNTAX_TOPICS.length} topics for {name}. Click one to generate its syntax, example, and output.
        </p>
        <div className="flex flex-wrap gap-2">
          {SYNTAX_TOPICS.map((t) => (
            <button
              key={t}
              onClick={() => load(t)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                topic === t ? "bg-brand-gradient text-white" : "border border-slate-300 hover:border-accent dark:border-white/20"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {!topic && <p className="text-slate-600 dark:text-slate-300">Choose a topic to see the {name} syntax.</p>}
      {error && <ErrorBanner message={error} />}
      {loading && <LoadingMessage text={`Writing the ${name} ${topic} lesson...`} />}

      {sheet && !loading && (
        <div className="space-y-6">
          <SectionCard title={`1. Syntax: ${topic}`}>
            <CodeBlock key={sheet.syntax} code={sheet.syntax} fileName={`syntax.${fileExt}`} />
          </SectionCard>
          <SectionCard title="2. Example">
            <p className="mb-4 text-slate-700 dark:text-slate-200">{sheet.explanation}</p>
            <CodeBlock key={sheet.code} code={sheet.code} fileName={`example.${fileExt}`} />
          </SectionCard>
          <SectionCard title="3. Output">
            <pre className="overflow-x-auto rounded-2xl bg-slate-950 p-4 text-sm text-slate-100">{sheet.output}</pre>
          </SectionCard>
          <div className="rounded-2xl border border-accent/40 bg-accent/10 p-5">
            <p className="font-semibold">Tip</p>
            <p className="mt-1 text-slate-700 dark:text-slate-200">{sheet.tip}</p>
          </div>
        </div>
      )}
    </div>
  );
}
