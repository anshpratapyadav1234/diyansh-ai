import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcrypt";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";
import { sendVerificationEmail } from "@/lib/email";

export async function POST(request: NextRequest) {
  const { email } = await request.json();
  await connectDB();
  const user = await User.findOne({ email: String(email).toLowerCase() });
  // Do not disclose whether an account exists.
  if (!user) return NextResponse.json({ success: true, message: "If the account exists, a code has been sent." });
  const code = String(Math.floor(100000 + Math.random() * 900000));
  user.verificationCode = await bcrypt.hash(code, 10);
  user.verificationCodeExpires = new Date(Date.now() + 10 * 60 * 1000);
  await user.save();
  await sendVerificationEmail({ email: user.email, code, purpose: "reset" });
  return NextResponse.json({ success: true, message: "If the account exists, a code has been sent." });
}
