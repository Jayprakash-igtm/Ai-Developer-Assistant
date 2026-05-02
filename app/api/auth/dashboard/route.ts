import { NextResponse } from "next/server";
import { getUserFromToken } from "@/lib/getUserfromToken";
import { connectDB } from "@/lib/db";
import { User } from "@/model/User";

export async function GET() {
  try {
    // 🔐 Get user from token
    const { userId } = await getUserFromToken();

    await connectDB();

    const user = await User.findById(userId).select("-password");

    return NextResponse.json({
      message: "Dashboard data",
      user,
    });
  } catch (err) {
    console.log('dashboard err:', err);
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }
}