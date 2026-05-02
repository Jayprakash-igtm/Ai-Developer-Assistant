import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { connectDB } from "@/lib/db";
import { User } from "@/model/User";

const JWT_SECRET = process.env.JWT_SECRET!;

export async function POST(req: Request) {
  try {
    const authHeader = req.headers.get("authorization");

    if (!authHeader) {
      return NextResponse.json({ error: "No token" }, { status: 401 });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string };

    await connectDB();

    await User.findByIdAndUpdate(decoded.userId, {
      vscodeConnected: true,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("VSCode connect error:", err);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}