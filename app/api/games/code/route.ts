export const maxDuration = 60;

import { NextResponse } from "next/server";
import { askAiForJson } from "@/lib/ai/gemini";
import { aiErrorResponse } from "@/lib/ai/errors";
import { codeGamePrompt } from "@/lib/ai/prompts";
import { cleanLanguage, cleanLevel, cleanQuestion } from "@/lib/validate";

type Result = {
  title: string;
  rounds: {
    type: "predict" | "bug" | "blank";
    question: string;
    code: string;
    options: { label: string; correct: boolean }[];
    explanation: string;
  }[];
};

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const language = cleanLanguage(body?.language);
  const topic = cleanQuestion(body?.topic);
  if (!language || !topic) {
    return NextResponse.json({ error: "A language and a topic are required." }, { status: 400 });
  }

  const prompt = codeGamePrompt({ language, topic, level: cleanLevel(body?.level) });
  try {
    const result = await askAiForJson<Result>({ system: prompt.system, user: prompt.user, maxTokens: 2500 });
    return NextResponse.json(result);
  } catch (err) {
    return aiErrorResponse(err);
  }
}
