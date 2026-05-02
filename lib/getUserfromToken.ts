// import { cookies } from "next/headers";
// import jwt from "jsonwebtoken";

// const JWT_SECRET = process.env.JWT_SECRET!;

// export function getUserFromToken() {
//   try {
//     const cookieStore = await cookies();
//     const token = cookieStore.get("token")?.value;

//     if (!token) {
//       throw new Error("No token");
//     }

//     const decoded = jwt.verify(token, JWT_SECRET) as {
//       userId: string;
//     };

//     return decoded;
//   } catch (err) {
//     throw new Error("Unauthorized");
//   }
// }

import { cookies } from "next/headers";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET!;

export async function getUserFromToken() {
  try {
    const cookieStore = await cookies(); // Note: cookies() is async in Next.js 15+
    const token = cookieStore.get("token")?.value;

    if (!token) {
      throw new Error("No token");
    }

    const decoded = jwt.verify(token, JWT_SECRET) as {
      userId: string;
    };

    return decoded;
  } catch (err) {
    console.error('Token error:', err);
    throw new Error("Unauthorized");
  }
}