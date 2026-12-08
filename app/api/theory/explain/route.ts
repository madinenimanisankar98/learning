export const maxDuration = 60;

import { NextResponse } from "next/server";
import { askAiForJson } from "@/lib/ai/gemini";
import { aiErrorResponse } from "@/lib/ai/errors";
import { theoryPrompt } from "@/lib/ai/prompts";
import { cleanLevel, cleanQuestion } from "@/lib/validate";
import type { TheoryLesson } from "@/types/learning";

const ALLOWED_MARKS = [5, 10, 15, 20];

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const question = cleanQuestion(body?.question);
  if (!question) {
    return NextResponse.json({ error: "Please enter a question (1 to 500 characters)." }, { status: 400 });
  }

  const requestedMarks = Number(body?.marks);
  const marks = ALLOWED_MARKS.includes(requestedMarks) ? requestedMarks : 10;
  const level = cleanLevel(body?.level);
  const telugu = body?.telugu === true;

  try {
    const prompt = theoryPrompt({ question, level, telugu, marks });
    const lesson = await askAiForJson<TheoryLesson>({
      system: prompt.system,
      user: prompt.user,
      maxTokens: 4000,
    });
    return NextResponse.json(lesson);
  } catch (err) {
    return aiErrorResponse(err);
  }
}
