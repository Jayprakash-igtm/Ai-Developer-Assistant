import { NextResponse } from "next/server";
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export async function POST(req: Request) {
  const body = await req.json();

  const { totalTime, idleTime, streak, languageMap } = body;

  const prompt = `
You are a productivity coach.

User stats:
- Total coding time: ${totalTime} minutes
- Idle time: ${idleTime} minutes
- Streak: ${streak} days
- Languages: ${JSON.stringify(languageMap)}

Give 3 short insights and 1 improvement suggestion.
`;

  try {
  const response = await client.chat.completions.create({
    model: "gpt-4.1-mini",
    messages: [{ role: "user", content: prompt }],
  });

  return NextResponse.json({
    insights: response.choices[0].message.content,
  });

} catch (error: unknown) {
  if (error instanceof Error) {
    console.error("OpenAI error:", error.message);
  } else {
    console.error("OpenAI error:", error);
  }

  return NextResponse.json(
    {
      insights:
        "AI insights unavailable. Please check API quota or billing.",
    },
    { status: 200 } // 👈 IMPORTANT: don't send 500
  );
}
}