import { randomUUID } from "crypto";
import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";

export const runtime = "nodejs";

const allowedTypes: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
};

async function getUserId(request: NextRequest) {
  const token = request.cookies.get("token")?.value;
  if (!token) return null;
  const secret = new TextEncoder().encode(process.env.JWT_SECRET);
  const { payload } = await jwtVerify(token, secret);
  return typeof payload.id === "string" ? payload.id : null;
}

export async function POST(request: NextRequest) {
  try {
    const userId = await getUserId(request);
    if (!userId) return NextResponse.json({ success: false, message: "Not logged in" }, { status: 401 });

    const formData = await request.formData();
    const file = formData.get("avatar");
    if (!(file instanceof File)) return NextResponse.json({ success: false, message: "Choose an image first." }, { status: 400 });
    if (!allowedTypes[file.type]) return NextResponse.json({ success: false, message: "Use a JPG, PNG, WebP, or GIF image." }, { status: 400 });
    if (file.size > 5 * 1024 * 1024) return NextResponse.json({ success: false, message: "Image must be 5 MB or smaller." }, { status: 400 });

    const extension = allowedTypes[file.type];
    const filename = `${userId}-${randomUUID()}.${extension}`;
    const avatarDirectory = path.join(process.cwd(), "public", "uploads", "avatars");
    await mkdir(avatarDirectory, { recursive: true });
    await writeFile(path.join(avatarDirectory, filename), Buffer.from(await file.arrayBuffer()));

    const avatarUrl = `/uploads/avatars/${filename}`;
    await connectDB();
    await User.findByIdAndUpdate(userId, { avatarUrl });
    return NextResponse.json({ success: true, avatarUrl });
  } catch (error) {
    console.error("Avatar upload failed:", error);
    return NextResponse.json({ success: false, message: "Unable to upload the image." }, { status: 500 });
  }
}
