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

// Models are tried in order. A busy model (503) is retried a few times with a short wait.
// A model that is unavailable (404) is skipped and the next one is used.
const MODELS = Array.from(
  new Set(
    [
      process.env.GEMINI_MODEL,
      "gemini-3.5-flash-lite",
      "gemini-3.5-flash",
      "gemini-2.5-flash-lite",
      "gemini-2.5-flash",
      "gemini-2.0-flash",
    ].filter((m): m is string => Boolean(m))
  )
);

const MAX_ATTEMPTS_PER_MODEL = 3;

type AskOptions = {
  system: string;
  user: string;
  maxTokens: number;
};

type GeminiResponse = {
  candidates?: { content?: { parts?: { text?: string }[] } }[];
  error?: { message?: string; status?: string };
};

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function askAiForJson<T>({ system, user, maxTokens }: AskOptions): Promise<T> {
  const apiKey = getGeminiApiKey();
  if (!apiKey) {
    throw new AiConfigError(
      "AI is not configured yet. Add your GEMINI_API_KEY to .env.local and restart the server."
    );
  }

  let lastError: AiRequestError | null = null;

  for (const model of MODELS) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;

    for (let attempt = 1; attempt <= MAX_ATTEMPTS_PER_MODEL; attempt++) {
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

      if (response.ok) {
        const text = (data.candidates?.[0]?.content?.parts ?? []).map((part) => part.text ?? "").join("");
        if (!text) {
          throw new AiRequestError("The AI returned an empty response. Please try again.", 502);
        }
        return parseJsonObject<T>(text);
      }

      console.error(`Gemini API error (${model}, attempt ${attempt}):`, response.status, data.error?.message);

      if (response.status === 429) {
        throw new AiRequestError(
          "The free AI limit has been reached for now. Wait a minute and try again, or try again later today.",
          429
        );
      }
      if (response.status === 400 || response.status === 401 || response.status === 403) {
        throw new AiRequestError(
          "The AI service rejected the request. Check GEMINI_API_KEY in your environment settings, then redeploy.",
          502
        );
      }

      // Busy model: wait a little and try the same model again.
      if (response.status === 503 && attempt < MAX_ATTEMPTS_PER_MODEL) {
        await sleep(attempt * 1500);
        continue;
      }

      // Unavailable or still busy: move on to the next model.
      lastError = new AiRequestError("The AI service is busy right now. Please try again in a moment.", 502);
      break;
    }
  }

  throw lastError ?? new AiRequestError("The AI service is unavailable right now. Please try again.", 502);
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
