import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Activity } from "@/model/Activity";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET!;

type JwtPayload = {
  userId: string;
};

export async function POST(req: Request) {
  try {
    // 🔐 1. Get Authorization header
    const authHeader = req.headers.get("authorization");

    if (!authHeader) {
      return NextResponse.json(
        { error: "No token provided" },
        { status: 401 }
      );
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
      return NextResponse.json(
        { error: "Invalid token format" },
        { status: 401 }
      );
    }

    // 🔐 2. Verify token
    let decoded: JwtPayload;
    try {
      decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;
    } catch (err) {
      console.log('Token err at activity api:', err);
      return NextResponse.json(
        { error: "Invalid or expired token" },
        { status: 401 }
      );
    }

    const userId = decoded.userId;

    // 📦 3. Parse body
    const body = await req.json();

    const {
      startTime,
      endTime,
      projectName,
      fileName,
      language,
      idleTime,
      source,
    } = body;

    if (!startTime || !endTime) {
      return NextResponse.json(
        { error: "startTime and endTime required" },
        { status: 400 }
      );
    }

    await connectDB();

    // ⏱ 4. Calculate duration
    const duration =
  (new Date(endTime).getTime() - new Date(startTime).getTime()) /
  (1000 * 60); // minutes

const activeTime = duration - (idleTime || 0) / 60;

const date = new Date(startTime).toISOString().split("T")[0];

    // 💾 5. Save activity
    const activity = await Activity.create({
  userId,
  startTime,
  endTime,
  duration,
  activeTime,
  idleTime,
  projectName,
  fileName,
  language,
  source,
  date,
});

    return NextResponse.json({
      message: "Activity saved",
      activity,
    });

  } catch (err) {
    console.error("POST activity error:", err);

    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}

export async function GET(req: Request) {
  try {
    const authHeader = req.headers.get("authorization");

    if (!authHeader) {
      return NextResponse.json(
        { error: "No token provided" },
        { status: 401 }
      );
    }

    const token = authHeader.split(" ")[1];

    let decoded: JwtPayload;
    try {
      decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;
    } catch {
      return NextResponse.json(
        { error: "Invalid token" },
        { status: 401 }
      );
    }

    const userId = decoded.userId;

    await connectDB();

    const activities = await Activity.find({ userId })
      .sort({ startTime: -1 })
      .limit(50);

    return NextResponse.json({ activities });

  } catch (err) {
    console.error("GET activity error:", err);

    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}