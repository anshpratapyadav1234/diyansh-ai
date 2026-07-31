import { NextRequest } from "next/server";
import jwt from "jsonwebtoken";

export type AuthUser = { id: string; email: string };

const secret = process.env.JWT_SECRET;

export function getAuthUser(request: NextRequest): AuthUser | null {
  const token = request.cookies.get("token")?.value;
  if (!token || !secret) return null;

  try {
    const payload = jwt.verify(token, secret) as AuthUser;
    return payload.id && payload.email ? { id: String(payload.id), email: payload.email } : null;
  } catch {
    return null;
  }
}

export function createAuthToken(user: { _id: unknown; email: string }) {
  if (!secret) throw new Error("JWT_SECRET is not configured.");
  return jwt.sign({ id: String(user._id), email: user.email }, secret, { expiresIn: "7d" });
}

export function setAuthCookie(response: Response, token: string) {
  // NextResponse extends Response and exposes cookies at runtime.
  (response as Response & { cookies: { set: (options: Record<string, unknown>) => void } }).cookies.set({
    name: "token", value: token, httpOnly: true, secure: process.env.NODE_ENV === "production",
    sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 7,
  });
}
