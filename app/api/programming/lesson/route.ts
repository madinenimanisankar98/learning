export const maxDuration = 60;

import { NextResponse } from "next/server";
import { askAiForJson } from "@/lib/ai/gemini";
import { aiErrorResponse } from "@/lib/ai/errors";
import { lessonPrompt } from "@/lib/ai/prompts";
import { cleanLanguage, cleanLevel, cleanQuestion } from "@/lib/validate";
import type { Lesson } from "@/types/learning";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const question = cleanQuestion(body?.question);
  const language = cleanLanguage(body?.language);
  if (!question || !language) {
    return NextResponse.json({ error: "A question and a language are required." }, { status: 400 });
  }

  const level = cleanLevel(body?.level);
  const telugu = body?.telugu === true;

  try {
    const prompt = lessonPrompt({ question, language, level, telugu });
    const lesson = await askAiForJson<Lesson>({
      system: prompt.system,
      user: prompt.user,
      maxTokens: 4000,
    });
    return NextResponse.json(lesson);
  } catch (err) {
    return aiErrorResponse(err);
  }
}
