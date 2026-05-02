import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { connectDB } from "@/lib/db";
import { User } from "@/model/User";

export async function GET(req: Request) {
  const authHeader = req.headers.get("authorization");
  const token = authHeader?.split(" ")[1];

  const decoded = jwt.verify(token!, process.env.JWT_SECRET!) as {
    userId: string;
  };

  await connectDB();

  const user = await User.findById(decoded.userId);

  if (!user?.githubToken) {
    return NextResponse.json({ error: "Not connected" });
  }

  // 🔥 Get today's events
  const res = await fetch(
    `https://api.github.com/users/${user.githubUsername}/events`,
    {
      headers: {
        Authorization: `Bearer ${user.githubToken}`,
      },
    }
  );

  const events = await res.json();

  const today = new Date().toISOString().split("T")[0];

  type GitHubEvent = {
  created_at: string;
  type: string;
};

const todayEvents = (events as GitHubEvent[]).filter((e) =>
  e.created_at.startsWith(today)
);

  return NextResponse.json({
    count: todayEvents.length,
    events: todayEvents || [],
  });
}