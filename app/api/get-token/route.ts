// import { NextResponse } from "next/server";

// export async function GET(req: Request) {
//   try {
//     const cookie = req.headers.get("cookie") || "";

//     const token = cookie
//       .split("; ")
//       .find((c) => c.startsWith("token="))
//       ?.split("=")[1];

//     if (!token) {
//       return NextResponse.json(
//         { error: "No token found" },
//         { status: 401 }
//       );
//     }

//     return NextResponse.json({ token });
//   } catch (err) {
//     console.log('Extension token error:', err);
//     return NextResponse.json(
//       { error: "Something went wrong" },
//       { status: 500 }
//     );
//   }
// }

import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function GET() {
  try {
    const cookieStore = await cookies();
const token = cookieStore.get("token")?.value;

    if (!token) {
      return NextResponse.json(
        { error: "No token found" },
        { status: 401 }
      );
    }

    return NextResponse.json({ token });
  } catch (err) {
    console.log("Extension token error:", err);

    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}