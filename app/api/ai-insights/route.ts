// import { NextResponse } from "next/server";
// import OpenAI from "openai";

// const client = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY!,
// });

// export async function POST(req: Request) {
//   const body = await req.json();

//   const { totalTime, idleTime, streak, languageMap } = body;

//   const prompt = `
// You are a productivity coach.

// User stats:
// - Total coding time: ${totalTime} minutes
// - Idle time: ${idleTime} minutes
// - Streak: ${streak} days
// - Languages: ${JSON.stringify(languageMap)}

// Give 3 short insights and 1 improvement suggestion.
// `;

//   try {
//   const response = await client.chat.completions.create({
//     model: "gpt-4.1-mini",
//     messages: [{ role: "user", content: prompt }],
//   });

//   return NextResponse.json({
//     insights: response.choices[0].message.content,
//   });

// } catch (error: unknown) {
//   if (error instanceof Error) {
//     console.error("OpenAI error:", error.message);
//   } else {
//     console.error("OpenAI error:", error);
//   }

//   return NextResponse.json(
//     {
//       insights:
//         "AI insights unavailable.",
//     },
//     { status: 200 } // 👈 IMPORTANT: don't send 500
//   );
// }
// }

// import { NextResponse } from "next/server";
// import { GoogleGenerativeAI } from "@google/generative-ai";

// const genAI = new GoogleGenerativeAI(
//   process.env.GOOGLE_API_KEY! // 🔥 use this instead of OPENAI_API_KEY
// );


// async function generateWithRetry(model: any, contents: any, retries = 3) {
//   for (let i = 0; i < retries; i++) {
//     try {
//       return await model.generateContent(contents);
//     } catch (error: any) {
//       const is429 = error?.status === 429;
//       if (is429 && i < retries - 1) {
//         const delay = (i + 1) * 15000; // 15s, 30s, 45s
//         console.log(`Rate limited. Retrying in ${delay / 1000}s...`);
//         await new Promise((res) => setTimeout(res, delay));
//       } else {
//         throw error;
//       }
//     }
//   }
// }


// export async function POST(req: Request) {
//   const body = await req.json();

//   const { totalTime, idleTime, streak, languageMap } = body;

//   const prompt = `
// You are a productivity coach.

// User stats:
// - Total coding time: ${totalTime} minutes
// - Idle time: ${idleTime} minutes
// - Streak: ${streak} days
// - Languages: ${JSON.stringify(languageMap)}

// Give 3 short insights and 1 improvement suggestion. Return ONLY 4 bullet points:
// - 3 insights
// - 1 improvement

// No extra text.
// `;

//   try {
//     const model = genAI.getGenerativeModel({
//   model: "gemini-1.5-flash-8b",         // ✅ Option 2 (newer, recommended)
// });

// const result = await generateWithRetry(model, { contents: [
//     {
//       role: "user",
//       parts: [{ text: prompt }],
//     },
//   ], });

// //     const result = await model.generateContent({
// //   contents: [
// //     {
// //       role: "user",
// //       parts: [{ text: prompt }],
// //     },
// //   ],
// // });
//     const response = await result.response;

//     const text = response.text();

//     return NextResponse.json({
//       insights: text,
//     });
//   } catch (error: unknown) {
//   console.error("Gemini error:", error);

//   return NextResponse.json(
//     {
//       insights: "AI insights unavailable.",
//     },
//     { status: 200 } // ✅ keep 200 to avoid frontend crash
//   );
// }
// }

// import { NextResponse } from "next/server";
// import { GoogleGenerativeAI, GenerativeModel, GenerateContentRequest, GenerateContentResult } from "@google/generative-ai";

// const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY!);

// // ✅ Module-level cache (5 min TTL)
// let cachedInsights: { text: string; timestamp: number } | null = null;
// const CACHE_TTL = 5 * 60 * 1000;

// // ✅ Retry logic with proper TypeScript types (no 'any')
// async function generateWithRetry(
//   model: GenerativeModel,
//   contents: GenerateContentRequest,
//   retries = 3
// ): Promise<GenerateContentResult> {
//   for (let i = 0; i < retries; i++) {
//     try {
//       return await model.generateContent(contents);
//     } catch (error: unknown) {
//       const is429 =
//         typeof error === "object" &&
//         error !== null &&
//         "status" in error &&
//         (error as { status: number }).status === 429;

//       if (is429 && i < retries - 1) {
//         const delay = (i + 1) * 15000; // 15s, 30s, 45s
//         console.log(`Rate limited. Retrying in ${delay / 1000}s...`);
//         await new Promise((res) => setTimeout(res, delay));
//       } else {
//         throw error;
//       }
//     }
//   }
//   throw new Error("Max retries reached");
// }

// export async function POST(req: Request) {
//   const body = await req.json();
//   const { totalTime, idleTime, streak, languageMap } = body;

//   // ✅ Return cached insights if still fresh
//   if (cachedInsights && Date.now() - cachedInsights.timestamp < CACHE_TTL) {
//     console.log("Returning cached insights");
//     return NextResponse.json({ insights: cachedInsights.text });
//   }

//   const prompt = `
// You are a productivity coach.

// User stats:
// - Total coding time: ${totalTime} minutes
// - Idle time: ${idleTime} minutes
// - Streak: ${streak} days
// - Languages: ${JSON.stringify(languageMap)}

// Give 3 short insights and 1 improvement suggestion. Return ONLY 4 bullet points:
// - 3 insights
// - 1 improvement

// No extra text.
// `;

//   try {
//     // ✅ gemini-2.5-flash: current stable model with free tier support
//     const model = genAI.getGenerativeModel({
//       model: "gemini-2.5-flash",
//     });

//     const result = await generateWithRetry(model, {
//       contents: [
//         {
//           role: "user",
//           parts: [{ text: prompt }],
//         },
//       ],
//     });

//     const text = result.response.text();

//     // ✅ Save fresh result to cache
//     cachedInsights = { text, timestamp: Date.now() };

//     return NextResponse.json({ insights: text });

//   } catch (error: unknown) {
//     console.error("Gemini error:", error);

//     // ✅ Return stale cache rather than failing completely
//     if (cachedInsights) {
//       console.log("Returning stale cache as fallback");
//       return NextResponse.json({ insights: cachedInsights.text });
//     }

//     return NextResponse.json(
//       { insights: "AI insights unavailable." },
//       { status: 200 }
//     );
//   }
// }

import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import {
  GoogleGenerativeAI,
  GenerativeModel,
  GenerateContentRequest,
  GenerateContentResult,
} from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY!);
const JWT_SECRET = process.env.JWT_SECRET!;

// ✅ Per-user cache
const cachedInsights = new Map<
  string,
  { text: string; timestamp: number }
>();

const CACHE_TTL = 5 * 60 * 1000;

// ✅ Retry logic
async function generateWithRetry(
  model: GenerativeModel,
  contents: GenerateContentRequest,
  retries = 3
): Promise<GenerateContentResult> {
  for (let i = 0; i < retries; i++) {
    try {
      return await model.generateContent(contents);
    } catch (error: unknown) {
      const is429 =
        typeof error === "object" &&
        error !== null &&
        "status" in error &&
        (error as { status: number }).status === 429;

      if (is429 && i < retries - 1) {
        const delay = (i + 1) * 15000;
        console.log(`Rate limited. Retrying in ${delay / 1000}s...`);
        await new Promise((res) => setTimeout(res, delay));
      } else {
        throw error;
      }
    }
  }
  throw new Error("Max retries reached");
}

export async function POST(req: Request) {
  try {
    // 🔐 Extract token
    const authHeader = req.headers.get("authorization");

    if (!authHeader) {
      return NextResponse.json({ insights: "Unauthorized" }, { status: 401 });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string };
    const userId = decoded.userId;

    const body = await req.json();
    const { totalTime, idleTime, streak, languageMap } = body;

    // 🔥 Create smarter cache key (updates when stats change)
    const cacheKey = `${userId}-${totalTime}-${streak}`;

    const userCache = cachedInsights.get(cacheKey);

    // ✅ Return cached if valid
    if (userCache && Date.now() - userCache.timestamp < CACHE_TTL) {
      console.log("Returning cached insights for:", userId);
      return NextResponse.json({ insights: userCache.text });
    }

    const prompt = `
You are a productivity coach.

User stats:
- Total coding time: ${totalTime} minutes
- Idle time: ${idleTime} minutes
- Streak: ${streak} days
- Languages: ${JSON.stringify(languageMap)}

Give 3 short insights and 1 improvement suggestion.
Return ONLY 4 bullet points.
`;

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });

    const result = await generateWithRetry(model, {
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }],
        },
      ],
    });

    const text = result.response.text();

    // ✅ Save per-user cache
    cachedInsights.set(cacheKey, {
      text,
      timestamp: Date.now(),
    });

    return NextResponse.json({ insights: text });

  } catch (error: unknown) {
    console.error("Gemini error:", error);

    return NextResponse.json(
      { insights: "AI insights unavailable." },
      { status: 200 }
    );
  }
}