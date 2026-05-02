import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { connectDB } from "@/lib/db";
import { User } from "@/model/User";

const JWT_SECRET = process.env.JWT_SECRET!;

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);

    const code = url.searchParams.get("code");
    const state = url.searchParams.get("state"); // 🔥 YOUR TOKEN

    if (!code || !state) {
      return NextResponse.json({ error: "Missing data" }, { status: 400 });
    }

    // 🔥 Decode user from state
    const decoded = jwt.verify(state, JWT_SECRET) as { userId: string };

    // 🔥 Exchange code for token
    const tokenRes = await fetch(
      "https://github.com/login/oauth/access_token",
      {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: new URLSearchParams({
          client_id: process.env.GITHUB_CLIENT_ID!,
          client_secret: process.env.GITHUB_CLIENT_SECRET!,
          code,
        }),
      }
    );

    const tokenData = await tokenRes.json();
    const accessToken = tokenData.access_token;

    // 🔥 Get GitHub user
    const userRes = await fetch("https://api.github.com/user", {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    const githubUser = await userRes.json();

    await connectDB();
console.log("1");
    // 🔥 UPDATE USER
    await User.findByIdAndUpdate(decoded.userId, {
      githubConnected: true,
      githubToken: accessToken,
      githubUsername: githubUser.login,
    });
console.log("2")
    return NextResponse.redirect("http://localhost:3000/dashboard");

  } catch (err) {
    console.error("GitHub callback error:", err);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}