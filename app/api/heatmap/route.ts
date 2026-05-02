import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { connectDB } from "@/lib/db";
import { Activity } from "@/model/Activity";

const JWT_SECRET = process.env.JWT_SECRET!;

export async function GET(req: Request) {
  try {
    const authHeader = req.headers.get("authorization");

    if (!authHeader) {
      return NextResponse.json({ error: "No token" }, { status: 401 });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string };

    await connectDB();

    const activities = await Activity.find({ userId: decoded.userId });

    const heatmap: Record<string, number> = {};

    activities.forEach((a) => {
      if (!a.startTime) return;

      const date = new Date(a.startTime).toISOString().split("T")[0];

      // 🔥 Ignore tiny noise sessions
      if (!a.duration || a.duration < 0.2) return;

      heatmap[date] = (heatmap[date] || 0) + a.duration;
    });

    return NextResponse.json({ heatmap });

  } catch (err) {
    console.error("🔥 Heatmap error:", err);
    return NextResponse.json(
      { error: "Failed to load heatmap" },
      { status: 500 }
    );
  }
}

// export async function GET(req: Request) {
//   try {
//     const url = new URL(req.url);
//     //const date = url.searchParams.get("date");

//     const authHeader = req.headers.get("authorization");
//     if (!authHeader) {
//       return NextResponse.json({ error: "No token" }, { status: 401 });
//     }

//     const token = authHeader.split(" ")[1];
//     const decoded = jwt.verify(token, JWT_SECRET) as { userId: string };

//      //if (!date) {
//     //   return NextResponse.json({ error: "Date required" }, { status: 400 });
//     // }

//     await connectDB();

//     // const startOfDay = new Date(date);
//     // startOfDay.setHours(0, 0, 0, 0);

//     // const endOfDay = new Date(date);
//     // endOfDay.setHours(23, 59, 59, 999);

//     const startOfDay = new Date(`${date}T00:00:00`);
// const endOfDay = new Date(`${date}T23:59:59.999`);

//     const activities = await Activity.find({
//       userId: decoded.userId,
//       startTime: {
//         $gte: startOfDay,
//         $lte: endOfDay,
//       },
//     });

//     let totalTime = 0;
//     let idleTime = 0;
//     const files = new Set();
//     const languages: Record<string, number> = {};

//     activities.forEach((a) => {
//       totalTime += a.duration || 0;
//       idleTime += a.idleTime || 0;

//       if (a.fileName) files.add(a.fileName);

//       if (a.language) {
//         languages[a.language] =
//           (languages[a.language] || 0) + (a.duration || 0);
//       }
//     });

//     const topLanguage =
//       Object.entries(languages).sort((a, b) => b[1] - a[1])[0]?.[0] || "N/A";

//     return NextResponse.json({
//       date,
//       totalTime,
//       idleTime,
//       files: files.size,
//       topLanguage,
//     });
//   } catch (err) {
//     console.error("Day details error:", err);
//     return NextResponse.json(
//       { error: "Failed to load day details" },
//       { status: 500 }
//     );
//   }
// }