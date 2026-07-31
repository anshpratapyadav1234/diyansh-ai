import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcrypt";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";

export async function POST(request: NextRequest) {
  const { email, code } = await request.json();
  await connectDB();
  const user = await User.findOne({ email: String(email).toLowerCase() });
  const valid = user && user.verificationCode && user.verificationCodeExpires && user.verificationCodeExpires > new Date()
    && await bcrypt.compare(String(code), user.verificationCode);
  if (!valid) return NextResponse.json({ success: false, message: "The code is invalid or expired." }, { status: 400 });
  user.emailVerified = true; user.verificationCode = ""; user.verificationCodeExpires = undefined;
  await user.save();
  return NextResponse.json({ success: true, message: "Email verified. You can now sign in." });
}
