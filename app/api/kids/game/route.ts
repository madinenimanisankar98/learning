import { NextResponse } from "next/server";
import { askAiForJson } from "@/lib/ai/gemini";
import { aiErrorResponse } from "@/lib/ai/errors";
import { kidsPrompt } from "@/lib/ai/prompts";
import { cleanQuestion } from "@/lib/validate";

type Result = {
  title: string;
  scenes: {
    emoji: string;
    story: string;
    question: string;
    options: { emoji: string; label: string; correct: boolean }[];
  }[];
};

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const topic = cleanQuestion(body?.topic);
  if (!topic) {
    return NextResponse.json({ error: "Please enter a topic (1 to 500 characters)." }, { status: 400 });
  }

  const prompt = kidsPrompt({ topic });
  try {
    const result = await askAiForJson<Result>({ system: prompt.system, user: prompt.user, maxTokens: 2000 });
    return NextResponse.json(result);
  } catch (err) {
    return aiErrorResponse(err);
  }
}
