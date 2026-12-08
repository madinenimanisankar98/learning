export const maxDuration = 60;

import { NextResponse } from "next/server";
import { askAiForJson } from "@/lib/ai/gemini";
import { aiErrorResponse } from "@/lib/ai/errors";
import { syntaxPrompt } from "@/lib/ai/prompts";
import { cleanLanguage, cleanQuestion } from "@/lib/validate";

type Result = {
  syntax: string;
  code: string;
  output: string;
  explanation: string;
  tip: string;
};

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const language = cleanLanguage(body?.language);
  const topic = cleanQuestion(body?.topic);
  if (!language || !topic) {
    return NextResponse.json({ error: "A language and a topic are required." }, { status: 400 });
  }

  const prompt = syntaxPrompt({ language, topic });
  try {
    const result = await askAiForJson<Result>({ system: prompt.system, user: prompt.user, maxTokens: 2000 });
    return NextResponse.json(result);
  } catch (err) {
    return aiErrorResponse(err);
  }
}
