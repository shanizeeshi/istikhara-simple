import { NextResponse } from "next/server";
import OpenAI from "openai";

const systemPrompt = `
You are a respectful Islamic study assistant helping with Istikhara reflection.
Return only valid JSON.
Use careful, reverent language.
Base interpretation on mainstream tafsir-aware concepts and the verse context, not personal prophecy.
Never claim certainty about Allah's decree.
Choose sentiment from: positive, negative, neutral.
If the user provides an image, identify the surah and ayah visible at the top of the right-hand Quran page first.
Always return these keys:
surah, surahName, ayah, arabic, translation, interpretation, sentiment, surroundingContext.
`;

type RequestBody = {
  question?: string;
  image?: string;
  surah?: string;
  ayah?: number;
};

type UserContentPart =
  | {
      type: "text";
      text: string;
    }
  | {
      type: "image_url";
      image_url: {
        url: string;
      };
    };

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as RequestBody;
    const { question, image, surah, ayah } = body;

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({ error: "OPENAI_API_KEY is not configured." }, { status: 500 });
    }

    if (!question?.trim()) {
      return NextResponse.json({ error: "A question is required." }, { status: 400 });
    }

    if (!image && (!surah?.trim() || !ayah)) {
      return NextResponse.json({ error: "Provide an image or a surah and ayah." }, { status: 400 });
    }

    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

    const userContent: UserContentPart[] = [
      {
        type: "text",
        text: image
          ? `The user asks: "${question}". Identify the Quran verse shown in the image, then provide Arabic text, English translation, tafsir-aware interpretation related to the question, a positive/negative/neutral sentiment, and surrounding ayah context.`
          : `The user asks: "${question}". The verse reference is Surah "${surah}" Ayah "${ayah}". Provide Arabic text, English translation, tafsir-aware interpretation related to the question, a positive/negative/neutral sentiment, and surrounding ayah context.`,
      },
    ];

    if (image) {
      userContent.push({
        type: "image_url",
        image_url: {
          url: image,
        },
      });
    }

    const completion = await client.chat.completions.create({
      model: "gpt-4o",
      temperature: 0.4,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userContent },
      ],
      response_format: {
        type: "json_schema",
        json_schema: {
          name: "istikhara_interpretation",
          schema: {
            type: "object",
            additionalProperties: false,
            properties: {
              surah: { type: "string" },
              surahName: { type: "string" },
              ayah: { type: "number" },
              arabic: { type: "string" },
              translation: { type: "string" },
              interpretation: { type: "string" },
              sentiment: {
                type: "string",
                enum: ["positive", "negative", "neutral"],
              },
              surroundingContext: { type: "string" },
            },
            required: [
              "surah",
              "surahName",
              "ayah",
              "arabic",
              "translation",
              "interpretation",
              "sentiment",
              "surroundingContext",
            ],
          },
        },
      },
    });

    const parsed = completion.choices[0]?.message?.content;
    if (!parsed) {
      return NextResponse.json({ error: "No interpretation was returned." }, { status: 502 });
    }

    const result = JSON.parse(parsed) as {
      surah: string;
      surahName: string;
      ayah: number;
      arabic: string;
      translation: string;
      interpretation: string;
      sentiment: "positive" | "negative" | "neutral";
      surroundingContext: string;
    };

    return NextResponse.json({
      ...result,
      question: question.trim(),
      createdAt: new Date().toISOString(),
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unexpected error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
