import { NextResponse } from "next/server";
import { v2 as cloudinary } from "cloudinary";
import { connectDB } from "@/lib/db";
import { User } from "@/model/User";
import jwt from "jsonwebtoken";
import { UploadApiResponse } from "cloudinary";

const JWT_SECRET = process.env.JWT_SECRET!;

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_NAME!,
  api_key: process.env.CLOUDINARY_KEY!,
  api_secret: process.env.CLOUDINARY_SECRET!,
});

export async function POST(req: Request) {
  try {

     // 🔐 1. Auth
    const authHeader = req.headers.get("authorization");

    if (!authHeader) {
      return NextResponse.json({ error: "No token" }, { status: 401 });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string };
   
    // 📦 2. Get file
    const formData = await req.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json({ error: "No file" }, { status: 400 });
    }

    await connectDB();

    // 📤 3. Upload to Cloudinary
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const upload = await new Promise<UploadApiResponse>((resolve, reject) => {
      cloudinary.uploader
        .upload_stream({ folder: "profiles" }, (err, result) => {
          if (err) return reject(err);
          if (!result) return reject(new Error("No result from Cloudinary"));

      resolve(result);
        })
        .end(buffer);
    });

    // 💾 4. Save URL in DB
    await User.findByIdAndUpdate(decoded.userId, {
      image: upload.secure_url,
    });

    return NextResponse.json({
      url: upload.secure_url,
    });
  } catch (err) {
    console.error("Upload error:", err);

    return NextResponse.json(
      { error: "Upload failed" },
      { status: 500 }
    );
  }
}