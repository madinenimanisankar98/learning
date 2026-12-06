import SectionCard, { BulletList } from "@/components/ui/SectionCard";
import type { TheoryLesson } from "@/types/learning";

export default function TheoryView({ lesson }: { lesson: TheoryLesson }) {
  return (
    <div className="space-y-6">
      <SectionCard title="1. Simple Introduction">
        <p className="leading-relaxed">{lesson.introduction}</p>
      </SectionCard>
      <SectionCard title="2. Definition">
        <p className="leading-relaxed">{lesson.definition}</p>
      </SectionCard>
      <SectionCard title="3. Basic Explanation">
        <p className="leading-relaxed">{lesson.basicExplanation}</p>
      </SectionCard>
      <SectionCard title="4. Detailed Explanation">
        <p className="leading-relaxed">{lesson.detailedExplanation}</p>
      </SectionCard>
      <SectionCard title="5. Step-by-Step Working">
        <BulletList items={lesson.stepByStep} ordered />
      </SectionCard>
      <SectionCard title="6. Real-World Examples">
        <BulletList items={lesson.realWorldExamples} />
      </SectionCard>
      <SectionCard title="7. Important Points">
        <BulletList items={lesson.importantPoints} />
      </SectionCard>
      <SectionCard title="8. Advantages and Disadvantages">
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <h3 className="mb-2 font-semibold">Advantages</h3>
            <BulletList items={lesson.advantages} />
          </div>
          <div>
            <h3 className="mb-2 font-semibold">Disadvantages</h3>
            <BulletList items={lesson.disadvantages} />
          </div>
        </div>
      </SectionCard>
      <SectionCard title="9. Summary">
        <p className="leading-relaxed">{lesson.summary}</p>
      </SectionCard>
      <SectionCard title="10. Quick Revision Points">
        <BulletList items={lesson.revisionPoints} />
      </SectionCard>
      {lesson.teluguSummary && (
        <SectionCard title="తెలుగు సారాంశం (Telugu Summary)">
          <p className="leading-relaxed">{lesson.teluguSummary}</p>
        </SectionCard>
      )}
    </div>
  );
}
