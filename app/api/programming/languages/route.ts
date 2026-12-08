export const maxDuration = 60;

import { NextResponse } from "next/server";
import { askAiForJson } from "@/lib/ai/gemini";
import { aiErrorResponse } from "@/lib/ai/errors";
import { languagePrompt } from "@/lib/ai/prompts";
import { cleanQuestion } from "@/lib/validate";
import type { LanguageOption } from "@/types/learning";

type Result = { interpretation: string; languages: LanguageOption[] };

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const question = cleanQuestion(body?.question);
  if (!question) {
    return NextResponse.json({ error: "Please enter a question (1 to 500 characters)." }, { status: 400 });
  }

  try {
    const result = await askAiForJson<Result>({
      system: languagePrompt.system,
      user: languagePrompt.user(question),
      maxTokens: 1024,
    });
    return NextResponse.json(result);
  } catch (err) {
    return aiErrorResponse(err);
  }
}
