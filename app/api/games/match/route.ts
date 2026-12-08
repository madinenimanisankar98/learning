export const maxDuration = 60;

import { NextResponse } from "next/server";
import { askAiForJson } from "@/lib/ai/gemini";
import { aiErrorResponse } from "@/lib/ai/errors";
import { matchPrompt } from "@/lib/ai/prompts";
import { cleanLevel, cleanQuestion } from "@/lib/validate";

type Result = { pairs: { term: string; definition: string }[] };

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const topic = cleanQuestion(body?.topic);
  if (!topic) {
    return NextResponse.json({ error: "Please enter a topic (1 to 500 characters)." }, { status: 400 });
  }

  const prompt = matchPrompt({ topic, level: cleanLevel(body?.level) });
  try {
    const result = await askAiForJson<Result>({ system: prompt.system, user: prompt.user, maxTokens: 1000 });
    return NextResponse.json(result);
  } catch (err) {
    return aiErrorResponse(err);
  }
}
