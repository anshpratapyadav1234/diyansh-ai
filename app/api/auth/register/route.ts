import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcrypt";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";
import { sendVerificationEmail } from "@/lib/email";

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const { fullName, email, password } = await req.json();

    // Validation
    if (!fullName || !email || !password) {
      return NextResponse.json(
        {
          success: false,
          message: "All fields are required.",
        },
        { status: 400 }
      );
    }

    // Check existing user
    const existingUser = await User.findOne({
      email: email.toLowerCase(),
    });

    if (existingUser?.emailVerified) {
      return NextResponse.json(
        {
          success: false,
          message: "Email already registered.",
        },
        { status: 409 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const code = String(Math.floor(100000 + Math.random() * 900000));
    const codeHash = await bcrypt.hash(code, 10);
    const user = existingUser || await User.create({ fullName, email: email.toLowerCase(), password: hashedPassword });
    if (existingUser) { user.fullName = fullName; user.password = hashedPassword; }
    user.verificationCode = codeHash;
    user.verificationCodeExpires = new Date(Date.now() + 10 * 60 * 1000);
    await user.save();
    await sendVerificationEmail({ email: user.email, code, purpose: "verify" });

    return NextResponse.json(
      {
        success: true,
        message: "We sent a verification code to your email.",
        email: user.email,
      },
      { status: 201 }
    );
  } catch (error: unknown) {
  console.error("========== FULL ERROR ==========");
  console.dir(error, { depth: null });
  console.error("================================");

  return NextResponse.json(
    {
      success: false,
      message: error instanceof Error ? error.message : "Internal Server Error.",
    },
    { status: 500 }
  );
}
}
