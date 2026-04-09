import { NextResponse } from "next/server";
import { isOpenAiConfigured, shouldUseMockAi } from "@/lib/env";

/**
 * POST multipart/form-data with field "file" — returns suggested pantry lines (mock without OpenAI vision).
 */
export async function POST(request: Request) {
  const form = await request.formData();
  const file = form.get("file");
  if (!file || !(file instanceof Blob)) {
    return NextResponse.json({ error: "Missing file" }, { status: 400 });
  }

  if (shouldUseMockAi() || !isOpenAiConfigured()) {
    return NextResponse.json({
      lines: [
        { name: "Whole milk", quantity: "1 gal", confidence: 0.72 },
        { name: "Eggs", quantity: "dozen", confidence: 0.65 },
        { name: "Baby spinach", confidence: 0.58 },
      ],
      mock: true,
      note: "Connect OPENAI_API_KEY for real receipt parsing.",
    });
  }

  const buf = Buffer.from(await file.arrayBuffer());
  const b64 = buf.toString("base64");
  const mime = file.type || "image/jpeg";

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
          role: "user",
          content: [
            {
              type: "text",
              text:
                'Extract grocery lines from this receipt image. JSON: { "lines": [ { "name": string, "quantity"?: string, "confidence": number } ] }',
            },
            {
              type: "image_url",
              image_url: {
                url: `data:${mime};base64,${b64}`,
              },
            },
          ],
        },
      ],
    }),
  });

  if (!res.ok) {
    return NextResponse.json(
      { error: "Vision parse failed", lines: [] },
      { status: 502 },
    );
  }

  const data = (await res.json()) as {
    choices: Array<{ message: { content: string } }>;
  };
  const text = data.choices[0]?.message?.content;
  if (!text) {
    return NextResponse.json({ lines: [] });
  }
  try {
    return NextResponse.json({ ...JSON.parse(text), mock: false });
  } catch {
    return NextResponse.json({ lines: [] });
  }
}
