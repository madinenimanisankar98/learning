import { LEVELS, type Level } from "@/types/learning";

export const MAX_QUESTION_LENGTH = 500;

export function cleanQuestion(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (trimmed.length === 0 || trimmed.length > MAX_QUESTION_LENGTH) return null;
  return trimmed;
}

export function cleanLanguage(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (trimmed.length === 0 || trimmed.length > 30) return null;
  return trimmed;
}

export function cleanLevel(value: unknown): Level {
  const found = LEVELS.find((level) => level.id === value);
  return found ? found.id : "beginner";
}
