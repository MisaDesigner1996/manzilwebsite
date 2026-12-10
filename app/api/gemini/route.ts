import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

interface GeminiRequestBody {
  prompt?: unknown;
  systemInstruction?: unknown;
}

export async function POST(request: NextRequest) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: 'GEMINI_API_KEY is not configured on the server.' },
      { status: 500 }
    );
  }

  let body: GeminiRequestBody;
  try {
    body = (await request.json()) as GeminiRequestBody;
  } catch {
    return NextResponse.json(
      { error: 'Invalid JSON request body.' },
      { status: 400 }
    );
  }

  if (typeof body.prompt !== 'string' || body.prompt.trim().length === 0) {
    return NextResponse.json(
      { error: 'A non-empty string "prompt" field is required.' },
      { status: 400 }
    );
  }

  const systemInstruction =
    typeof body.systemInstruction === 'string' && body.systemInstruction.trim().length > 0
      ? body.systemInstruction.trim()
      : undefined;

  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: body.prompt.trim(),
      config: systemInstruction ? { systemInstruction } : undefined,
    });

    return NextResponse.json({
      text: response.text ?? '',
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Failed to generate response.';
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
