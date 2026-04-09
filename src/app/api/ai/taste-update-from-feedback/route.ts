import { NextResponse } from "next/server";
import { z } from "zod";
import { shouldUseMockAi } from "@/lib/env";
import { mockTasteUpdateFromFeedback } from "@/lib/ai/mock";
import { defaultTastePreferences, type TastePreferences } from "@/lib/types/taste";

const bodySchema = z.object({
  prior: z.object({
    heat: z.number(),
    sweetness: z.number(),
    acidity: z.number(),
    richness: z.number(),
    herbForward: z.number(),
  }),
  tags: z.array(z.string()).optional(),
  freeText: z.string().optional(),
});

function clampTaste(p: TastePreferences): TastePreferences {
  const c = (n: number) => Math.min(5, Math.max(1, Math.round(n)));
  return {
    heat: c(p.heat),
    sweetness: c(p.sweetness),
    acidity: c(p.acidity),
    richness: c(p.richness),
    herbForward: c(p.herbForward),
  };
}

export async function POST(request: Request) {
  const parsed = bodySchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }

  const prior: TastePreferences = {
    ...defaultTastePreferences,
    ...parsed.data.prior,
  };

  if (shouldUseMockAi()) {
    const m = mockTasteUpdateFromFeedback(prior);
    return NextResponse.json({
      preferences: clampTaste(m.preferences as TastePreferences),
      insight: m.insight,
    });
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
            'Given prior taste sliders (1-5) and feedback tags/text, output JSON: { "preferences": { heat, sweetness, acidity, richness, herbForward }, "insight": string }. Adjust slightly; keep values 1-5 integers.',
        },
        {
          role: "user",
          content: JSON.stringify(parsed.data),
        },
      ],
    }),
  });

  if (!res.ok) {
    const m = mockTasteUpdateFromFeedback(prior);
    return NextResponse.json({
      preferences: clampTaste(m.preferences as TastePreferences),
      insight: m.insight,
    });
  }

  const data = (await res.json()) as {
    choices: Array<{ message: { content: string } }>;
  };
  const text = data.choices[0]?.message?.content;
  if (!text) {
    const m = mockTasteUpdateFromFeedback(prior);
    return NextResponse.json({
      preferences: clampTaste(m.preferences as TastePreferences),
      insight: m.insight,
    });
  }
  try {
    const out = JSON.parse(text) as {
      preferences: TastePreferences;
      insight: string;
    };
    return NextResponse.json({
      preferences: clampTaste({ ...prior, ...out.preferences }),
      insight: out.insight,
    });
  } catch {
    const m = mockTasteUpdateFromFeedback(prior);
    return NextResponse.json({
      preferences: clampTaste(m.preferences as TastePreferences),
      insight: m.insight,
    });
  }
}
