import { NextResponse } from "next/server";
import { z } from "zod";
import { shouldUseMockAi } from "@/lib/env";
import { mockCookStep } from "@/lib/ai/mock";

const bodySchema = z.object({
  stepIndex: z.number().int().min(0),
  stepText: z.string(),
  recipeTitle: z.string(),
});

export async function POST(request: Request) {
  const parsed = bodySchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }

  const { stepIndex, stepText, recipeTitle } = parsed.data;

  if (shouldUseMockAi()) {
    return NextResponse.json(mockCookStep(stepIndex));
  }

  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content:
            'Output JSON only: { "tip": string, "tasteTweak"?: string, "ifMissing": string }. Short, supportive. No unsafe food preservation.',
        },
        {
          role: "user",
          content: `Recipe: ${recipeTitle}. Step ${stepIndex + 1}: ${stepText}`,
        },
      ],
    }),
  });

  if (!res.ok) {
    return NextResponse.json(mockCookStep(stepIndex));
  }

  const data = (await res.json()) as {
    choices: Array<{ message: { content: string } }>;
  };
  const text = data.choices[0]?.message?.content;
  if (!text) {
    return NextResponse.json(mockCookStep(stepIndex));
  }
  try {
    return NextResponse.json(JSON.parse(text));
  } catch {
    return NextResponse.json(mockCookStep(stepIndex));
  }
}
