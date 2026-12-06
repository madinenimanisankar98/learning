import { NextResponse } from "next/server";
import { AiConfigError, AiRequestError } from "./gemini";

export function aiErrorResponse(err: unknown) {
  if (err instanceof AiConfigError) {
    return NextResponse.json({ error: err.message }, { status: 503 });
  }
  if (err instanceof AiRequestError) {
    return NextResponse.json({ error: err.message }, { status: err.status });
  }
  console.error(err);
  return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
}
