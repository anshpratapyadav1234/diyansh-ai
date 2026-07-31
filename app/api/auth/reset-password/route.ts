import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcrypt";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";

export async function POST(request: NextRequest) {
  const { email, code, password } = await request.json();
  if (!password || String(password).length < 6) return NextResponse.json({ success: false, message: "Password must be at least 6 characters." }, { status: 400 });
  await connectDB();
  const user = await User.findOne({ email: String(email).toLowerCase() });
  const valid = user && user.verificationCode && user.verificationCodeExpires && user.verificationCodeExpires > new Date()
    && await bcrypt.compare(String(code), user.verificationCode);
  if (!valid) return NextResponse.json({ success: false, message: "The code is invalid or expired." }, { status: 400 });
  user.password = await bcrypt.hash(password, 10); user.verificationCode = ""; user.verificationCodeExpires = undefined;
  await user.save();
  return NextResponse.json({ success: true, message: "Password updated. Please sign in." });
}
