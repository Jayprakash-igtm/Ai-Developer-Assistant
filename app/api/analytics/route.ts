// import { NextResponse } from "next/server";
// import jwt from "jsonwebtoken";
// import { connectDB } from "@/lib/db";
// import { Activity } from "@/model/Activity";

// const JWT_SECRET = process.env.JWT_SECRET!;

// export async function GET(req: Request) {
//   try {
//     // 🔐 Auth
//     const authHeader = req.headers.get("authorization");

//     if (!authHeader) {
//       return NextResponse.json({ error: "No token" }, { status: 401 });
//     }

//     const token = authHeader.split(" ")[1];

//     const decoded = jwt.verify(token, JWT_SECRET) as { userId: string };
//     const userId = decoded.userId;

//     await connectDB();

//     const activities = await Activity.find({ userId });

//     // 📊 TOTALS
//     let totalTime = 0;
//     let idleTime = 0;

//     const languageMap: Record<string, number> = {};
//     const dayMap: Record<string, boolean> = {};

//     activities.forEach((a) => {
//       totalTime += a.duration || 0;
//       idleTime += (a.idleTime || 0) / 60; // convert to minutes

//       // Language tracking
//       languageMap[a.language] =
//         (languageMap[a.language] || 0) + (a.duration || 0);

//       // Daily activity
//       const day = new Date(a.startTime).toISOString().split("T")[0];
//       dayMap[day] = true;
//     });

//     const productiveTime = Math.max(0, totalTime - idleTime);
//     const productivity =
//       totalTime > 0 ? ((productiveTime / totalTime) * 100).toFixed(2) : 0;

//     // 🔥 STREAK CALCULATION
//     const days = Object.keys(dayMap)
//   .map((d) => new Date(d))
//   .sort((a, b) => b.getTime() - a.getTime());
//     let streak = 0;
//     let longestStreak = 0;
//     let currentStreak = 0;

//     let prevDate: Date | null = null;

//     days.forEach((date) => {
//       if (!prevDate) {
//         currentStreak = 1;
//       } else {
//         const diff = Math.round(
//   (prevDate.getTime() - date.getTime()) / (1000 * 60 * 60 * 24)
// );

//         if (diff === 1) {
//           currentStreak++;
//         } else {
//           longestStreak = Math.max(longestStreak, currentStreak);
//           currentStreak = 1;
//         }
//       }

//       prevDate = date;
//     });

//     longestStreak = Math.max(longestStreak, currentStreak);
//     streak = currentStreak;

//     return NextResponse.json({
//       totalTime,
//       productiveTime,
//       idleTime,
//       productivity,
//       languageMap,
//       streak,
//       longestStreak,
//     });
//   } catch (err) {
//     console.error("Analytics error:", err);
//     return NextResponse.json(
//       { error: "Failed to load analytics" },
//       { status: 500 }
//     );
//   }
// }

import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { connectDB } from "@/lib/db";
import { Activity } from "@/model/Activity";

const JWT_SECRET = process.env.JWT_SECRET!;

function getLocalDateString(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export async function GET(req: Request) {
  try {
    // 🔐 Auth
    const authHeader = req.headers.get("authorization");

    if (!authHeader) {
      return NextResponse.json({ error: "No token" }, { status: 401 });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string };
    const userId = decoded.userId;

    await connectDB();

    const activities = await Activity.find({ userId });

    const languageMap: Record<string, number> = {};
    const dayMap: Record<string, boolean> = {};

    const dailyStats: Record<
      string,
      { totalTime: number; idleTime: number; activeTime: number }
    > = {};

    // 🔥 INTERNAL lifetime counters (NOT returned)
    let totalTime = 0;
    let totalIdle = 0;

    activities.forEach((a) => {
      const duration = a.duration || 0;
      const idleMinutes = (a.idleTime || 0) / 60;

      totalTime += duration;
      totalIdle += idleMinutes;

      const d = new Date(a.startTime);
      const day = getLocalDateString(d);

      dayMap[day] = true;

      // 🔥 DAILY STATS
      if (!dailyStats[day]) {
        dailyStats[day] = {
          totalTime: 0,
          idleTime: 0,
          activeTime: 0,
        };
      }

      dailyStats[day].totalTime += duration;
      dailyStats[day].idleTime += idleMinutes;

      // Language tracking
      if (a.language) {
        languageMap[a.language] =
          (languageMap[a.language] || 0) + duration;
      }
    });

    // 🔥 Calculate activeTime per day
    Object.keys(dailyStats).forEach((day) => {
      const d = dailyStats[day];
      d.activeTime = Math.max(0, d.totalTime - d.idleTime);
    });

    // 🔥 Lifetime productivity ONLY
    const productiveTime = Math.max(0, totalTime - totalIdle);

    const productivity =
      totalTime > 0
        ? Number(((productiveTime / totalTime) * 100).toFixed(2))
        : 0;

    // 🔥 STREAK
    const days = Object.keys(dayMap)
      .map((d) => new Date(d))
      .sort((a, b) => b.getTime() - a.getTime());

    let streak = 0;
    let longestStreak = 0;
    let currentStreak = 0;

    let prevDate: Date | null = null;

    days.forEach((date) => {
      if (!prevDate) {
        currentStreak = 1;
      } else {
        const diff = Math.round(
          (prevDate.getTime() - date.getTime()) /
            (1000 * 60 * 60 * 24)
        );

        if (diff === 1) {
          currentStreak++;
        } else {
          longestStreak = Math.max(longestStreak, currentStreak);
          currentStreak = 1;
        }
      }

      prevDate = date;
    });

    longestStreak = Math.max(longestStreak, currentStreak);
    streak = currentStreak;

    return NextResponse.json({
      productivity,   // ✅ ONLY lifetime metric
      dailyStats,
      languageMap,
      streak,
      longestStreak,
    });

  } catch (err) {
    console.error("Analytics error:", err);
    return NextResponse.json(
      { error: "Failed to load analytics" },
      { status: 500 }
    );
  }
}