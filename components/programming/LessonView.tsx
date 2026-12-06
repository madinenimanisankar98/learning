import SectionCard, { BulletList } from "@/components/ui/SectionCard";
import CodeBlock from "./CodeBlock";
import { extensionFor } from "@/lib/languages";
import type { Lesson } from "@/types/learning";

type Props = {
  lesson: Lesson;
  language: string;
  telugu: boolean;
};

export default function LessonView({ lesson, language, telugu }: Props) {
  const fileName = `program.${extensionFor(language)}`;
  const lineByLine = lesson.lineByLine ?? [];
  const dryRun = lesson.dryRun ?? [];

  return (
    <div className="space-y-6">
      <SectionCard title="A. Understanding the Question">
        <p className="leading-relaxed">{lesson.understanding}</p>
        {telugu && lesson.understandingTe && <p className="mt-3 leading-relaxed">{lesson.understandingTe}</p>}
      </SectionCard>

      <SectionCard title="B. Problem Statement">
        <p className="leading-relaxed">{lesson.problemStatement}</p>
      </SectionCard>

      <SectionCard title="C. Logic and Algorithm">
        <BulletList items={lesson.logic} ordered />
      </SectionCard>

      <SectionCard title={`D. Complete Source Code (${language})`}>
        <CodeBlock key={lesson.code} code={lesson.code} fileName={fileName} />
      </SectionCard>

      <SectionCard title="E. Line-by-Line Explanation">
        <div className="space-y-4">
          {lineByLine.map((item, i) => (
            <div key={`${item.line}-${i}`} className="rounded-2xl border border-slate-200 p-4 dark:border-white/10">
              <div className="mb-2 flex items-start gap-3">
                <span className="rounded-md bg-brand-gradient px-2 py-0.5 text-xs font-bold text-white">
                  Line {item.line}
                </span>
                <code className="font-mono text-sm text-slate-800 dark:text-slate-100">{item.code}</code>
              </div>
              <p className="text-slate-700 dark:text-slate-200">{item.explanation}</p>
              {telugu && item.explanationTe && (
                <p className="mt-2 text-slate-600 dark:text-slate-300">{item.explanationTe}</p>
              )}
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="F. Programming Concepts Used">
        <div className="flex flex-wrap gap-2">
          {(lesson.concepts ?? []).map((concept) => (
            <span key={concept} className="rounded-full bg-accent/15 px-3 py-1 text-sm font-semibold text-primary dark:text-accent">
              {concept}
            </span>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="G. Sample Input">
        <pre className="overflow-x-auto rounded-2xl bg-slate-950 p-4 text-sm text-slate-100">{lesson.sampleInput}</pre>
      </SectionCard>

      <SectionCard title="H. Expected Output">
        <pre className="overflow-x-auto rounded-2xl bg-slate-950 p-4 text-sm text-slate-100">{lesson.expectedOutput}</pre>
      </SectionCard>

      <SectionCard title="I. Step-by-Step Execution">
        <BulletList items={lesson.executionSteps} ordered />
      </SectionCard>

      <SectionCard title="J. Dry Run Table">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-white/10">
                <th className="py-2 pr-4 font-semibold">Step</th>
                <th className="py-2 pr-4 font-semibold">Variables</th>
                <th className="py-2 font-semibold">Output</th>
              </tr>
            </thead>
            <tbody>
              {dryRun.map((row, i) => (
                <tr key={i} className="border-b border-slate-100 dark:border-white/5">
                  <td className="py-2 pr-4 align-top">{row.step}</td>
                  <td className="py-2 pr-4 align-top font-mono">{row.variables}</td>
                  <td className="py-2 align-top font-mono">{row.output}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </div>
  );
}
