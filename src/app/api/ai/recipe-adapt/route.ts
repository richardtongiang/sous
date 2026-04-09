import { NextResponse } from "next/server";
import { z } from "zod";
import { shouldUseMockAi } from "@/lib/env";
import { mockRecipeAdapt } from "@/lib/ai/mock";
import { defaultTastePreferences, type TastePreferences } from "@/lib/types/taste";

const bodySchema = z.object({
  tasteProfile: z
    .object({
      heat: z.number(),
      sweetness: z.number(),
      acidity: z.number(),
      richness: z.number(),
      herbForward: z.number(),
    })
    .optional(),
  recipe: z.object({
    title: z.string(),
    ingredients: z.array(z.string()).optional(),
    steps: z.array(z.string()).optional(),
  }),
});

export async function POST(request: Request) {
  const parsed = bodySchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }

  const taste: TastePreferences = {
    ...defaultTastePreferences,
    ...parsed.data.tasteProfile,
  };

  if (shouldUseMockAi()) {
    return NextResponse.json(mockRecipeAdapt(taste));
  }

  const { recipe } = parsed.data;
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
            "You are Sous, a warm cooking coach. Output JSON only with keys: substitutions (array of {original, suggestion, why}), additions (array of {item, why}), flavorNotes (array of strings). Respect allergies if mentioned. No medical claims.",
        },
        {
          role: "user",
          content: JSON.stringify({
            tasteProfile: taste,
            recipe,
          }),
        },
      ],
    }),
  });

  if (!res.ok) {
    return NextResponse.json(mockRecipeAdapt(taste));
  }

  const data = (await res.json()) as {
    choices: Array<{ message: { content: string } }>;
  };
  const text = data.choices[0]?.message?.content;
  if (!text) {
    return NextResponse.json(mockRecipeAdapt(taste));
  }
  try {
    return NextResponse.json(JSON.parse(text));
  } catch {
    return NextResponse.json(mockRecipeAdapt(taste));
  }
}
