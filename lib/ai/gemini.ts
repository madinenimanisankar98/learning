import { getGeminiApiKey } from "./config";

// Server-only. Calls Google's Gemini API. Never import this from a Client Component.

export class AiConfigError extends Error {}

export class AiRequestError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

const MODEL = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";

type AskOptions = {
  system: string;
  user: string;
  maxTokens: number;
};

type GeminiResponse = {
  candidates?: { content?: { parts?: { text?: string }[] } }[];
  error?: { message?: string; status?: string };
};

export async function askAiForJson<T>({ system, user, maxTokens }: AskOptions): Promise<T> {
  const apiKey = getGeminiApiKey();
  if (!apiKey) {
    throw new AiConfigError(
      "AI is not configured yet. Add your GEMINI_API_KEY to .env.local and restart the server."
    );
  }

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;

  let response: Response;
  try {
    response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: `${system}\n\nRespond with valid JSON only. No markdown, no code fences.` }],
        },
        contents: [{ role: "user", parts: [{ text: user }] }],
        generationConfig: {
          maxOutputTokens: maxTokens,
          temperature: 0.4,
          responseMimeType: "application/json",
        },
      }),
    });
  } catch (err) {
    console.error(err);
    throw new AiRequestError("Could not reach the AI service. Check your connection and try again.", 502);
  }

  const data = (await response.json().catch(() => ({}))) as GeminiResponse;

  if (!response.ok) {
    console.error("Gemini API error:", response.status, data.error?.message);
    if (response.status === 429) {
      throw new AiRequestError(
        "The free AI limit has been reached for now. Wait a minute and try again, or try again later today.",
        429
      );
    }
    if (response.status === 400 || response.status === 401 || response.status === 403) {
      throw new AiRequestError(
        "The AI service rejected the request. Check GEMINI_API_KEY in .env.local, then restart the server.",
        502
      );
    }
    throw new AiRequestError("The AI service returned an error. Please try again.", 502);
  }

  const text = (data.candidates?.[0]?.content?.parts ?? []).map((part) => part.text ?? "").join("");
  if (!text) {
    throw new AiRequestError("The AI returned an empty response. Please try again.", 502);
  }

  return parseJsonObject<T>(text);
}

function parseJsonObject<T>(text: string): T {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start === -1 || end <= start) {
    throw new AiRequestError("The AI response was not in the expected format. Please try again.", 502);
  }
  try {
    return JSON.parse(text.slice(start, end + 1)) as T;
  } catch {
    throw new AiRequestError("The AI response could not be read. Please try again.", 502);
  }
}
