import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";
import bcrypt from "bcrypt";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";

async function getUserId(request: NextRequest) {
  const token = request.cookies.get("token")?.value;
  if (!token) return null;
  const secret = new TextEncoder().encode(process.env.JWT_SECRET);
  const { payload } = await jwtVerify(token, secret);
  return typeof payload.id === "string" ? payload.id : null;
}

function normalizeAvatarUrl(value?: string) {
  const avatar = value?.trim() || "";
  if (/^https?:\/\//.test(avatar) || avatar.startsWith("/")) return avatar;
  // A filename such as "avatar.jpg" is stored in public/images/profile.
  if (/^[\w.-]+\.(png|jpe?g|webp|gif)$/i.test(avatar)) return `/images/profile/${avatar}`;
  return "";
}

function publicUser(user: unknown) {
  const account = user as { fullName: string; email: string; avatarUrl?: string; homeCity?: string; travelPreferences?: Record<string, string>; settings?: Record<string, string | boolean | number> };
  return {
    fullName: account.fullName,
    email: account.email,
    avatarUrl: normalizeAvatarUrl(account.avatarUrl),
    homeCity: account.homeCity || "",
    travelPreferences: account.travelPreferences || {},
    settings: account.settings || {},
  };
}

export async function GET(request: NextRequest) {
  try {
    const id = await getUserId(request);
    if (!id) return NextResponse.json({ success: false, message: "Not logged in" }, { status: 401 });
    await connectDB();
    const user = await User.findById(id).lean();
    if (!user) return NextResponse.json({ success: false, message: "User not found" }, { status: 404 });
    return NextResponse.json({ success: true, user: publicUser(user) });
  } catch {
    return NextResponse.json({ success: false, message: "Unable to load account" }, { status: 401 });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const id = await getUserId(request);
    if (!id) return NextResponse.json({ success: false, message: "Not logged in" }, { status: 401 });
    const body = await request.json();
    const update: Record<string, unknown> = {};
    if (typeof body.fullName === "string" && body.fullName.trim()) update.fullName = body.fullName.trim();
    if (typeof body.avatarUrl === "string") update.avatarUrl = normalizeAvatarUrl(body.avatarUrl);
    if (typeof body.homeCity === "string") update.homeCity = body.homeCity.trim();
    if (body.travelPreferences && typeof body.travelPreferences === "object") update.travelPreferences = body.travelPreferences;
    if (body.settings && typeof body.settings === "object") update.settings = body.settings;

    if (body.newPassword) {
      if (typeof body.currentPassword !== "string" || body.newPassword.length < 8) {
        return NextResponse.json({ success: false, message: "Use your current password and a new password with at least 8 characters." }, { status: 400 });
      }
      await connectDB();
      const currentUser = await User.findById(id);
      if (!currentUser || !(await bcrypt.compare(body.currentPassword, currentUser.password))) {
        return NextResponse.json({ success: false, message: "Current password is incorrect." }, { status: 400 });
      }
      update.password = await bcrypt.hash(body.newPassword, 10);
    }

    await connectDB();
    const user = await User.findByIdAndUpdate(id, update, { new: true }).lean();
    if (!user) return NextResponse.json({ success: false, message: "User not found" }, { status: 404 });
    return NextResponse.json({ success: true, user: publicUser(user) });
  } catch {
    return NextResponse.json({ success: false, message: "Unable to update account" }, { status: 500 });
  }
}
