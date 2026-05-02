import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import { User } from "@/model/User";

export async function POST(req: Request) {
  try {
    console.log("A");
    const { firstName, lastName, email, password } = await req.json();
console.log("B");
    if (!firstName || !lastName || !email || !password) {
      return NextResponse.json(
        { error: "All fields required" },
        { status: 400 }
      );
    }
console.log("C");
    await connectDB();
console.log("D");
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return NextResponse.json(
        { error: "User already exists" },
        { status: 400 }
      );
    }
 console.log("1");
    const hashedPassword = await bcrypt.hash(password, 10);
 console.log("2");
    await User.create({
      firstName,
      lastName,
      email,
      password: hashedPassword,
      provider: "credentials",
    });
 console.log("3");
    return NextResponse.json({
      message: "User created successfully",
    });
     console.log("4");
  } catch (err) {
    console.error('signup err:',err);
    return NextResponse.json(
      { error: "Signup failed" },
      { status: 500 }
    );
  }
}