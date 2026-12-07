import SectionCard, { BulletList } from "@/components/ui/SectionCard";
import type { TheoryLesson } from "@/types/learning";

const has = (text?: string) => Boolean(text && text.trim());
const hasList = (items?: string[]) => Boolean(items && items.length > 0);

export default function TheoryView({ lesson, marks }: { lesson: TheoryLesson; marks?: number }) {
  return (
    <div className="space-y-6">
      {marks && (
        <p className="text-sm font-semibold uppercase tracking-wide text-secondary dark:text-accent">
          Answer for {marks} marks
        </p>
      )}

      {has(lesson.introduction) && (
        <SectionCard title="Introduction">
          <p className="leading-relaxed">{lesson.introduction}</p>
        </SectionCard>
      )}

      {has(lesson.definition) && (
        <SectionCard title="Definition">
          <p className="leading-relaxed">{lesson.definition}</p>
        </SectionCard>
      )}

      {has(lesson.basicExplanation) && (
        <SectionCard title="Explanation">
          <p className="leading-relaxed">{lesson.basicExplanation}</p>
        </SectionCard>
      )}

      {has(lesson.detailedExplanation) && (
        <SectionCard title="Detailed Explanation">
          <p className="leading-relaxed">{lesson.detailedExplanation}</p>
        </SectionCard>
      )}

      {hasList(lesson.stepByStep) && (
        <SectionCard title="Step-by-Step Working">
          <BulletList items={lesson.stepByStep} ordered />
        </SectionCard>
      )}

      {hasList(lesson.realWorldExamples) && (
        <SectionCard title="Examples">
          <BulletList items={lesson.realWorldExamples} />
        </SectionCard>
      )}

      {hasList(lesson.importantPoints) && (
        <SectionCard title="Key Points">
          <BulletList items={lesson.importantPoints} />
        </SectionCard>
      )}

      {(hasList(lesson.advantages) || hasList(lesson.disadvantages)) && (
        <SectionCard title="Advantages and Disadvantages">
          <div className="grid gap-6 md:grid-cols-2">
            {hasList(lesson.advantages) && (
              <div>
                <h3 className="mb-2 font-semibold">Advantages</h3>
                <BulletList items={lesson.advantages} />
              </div>
            )}
            {hasList(lesson.disadvantages) && (
              <div>
                <h3 className="mb-2 font-semibold">Disadvantages</h3>
                <BulletList items={lesson.disadvantages} />
              </div>
            )}
          </div>
        </SectionCard>
      )}

      {has(lesson.summary) && (
        <SectionCard title="Summary">
          <p className="leading-relaxed">{lesson.summary}</p>
        </SectionCard>
      )}

      {hasList(lesson.revisionPoints) && (
        <SectionCard title="Quick Revision Points">
          <BulletList items={lesson.revisionPoints} />
        </SectionCard>
      )}

      {has(lesson.teluguSummary) && (
        <SectionCard title="తెలుగు సారాంశం (Telugu Summary)">
          <p className="leading-relaxed">{lesson.teluguSummary}</p>
        </SectionCard>
      )}

      {has(lesson.finalExplanation) && (
        <SectionCard title="Final Clear Explanation">
          <p className="leading-relaxed">{lesson.finalExplanation}</p>
        </SectionCard>
      )}
    </div>
  );
}
