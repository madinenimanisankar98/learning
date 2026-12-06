// Server-only helper. Never import this from a Client Component.
export function getGeminiApiKey(): string | null {
  const key = process.env.GEMINI_API_KEY;
  if (!key || key.startsWith("your-")) return null;
  return key;
}
