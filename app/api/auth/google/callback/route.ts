import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";
import { createAuthToken, setAuthCookie } from "@/lib/auth";

export async function GET(request: NextRequest) {
  const base = new URL(request.url);
  const code = base.searchParams.get("code"); const state = base.searchParams.get("state");
  const expected = request.cookies.get("google_oauth_state")?.value;
  const clientId = process.env.GOOGLE_CLIENT_ID; const clientSecret = process.env.GOOGLE_CLIENT_SECRET; const jwtSecret = process.env.JWT_SECRET;
  if (!code || !state || state !== expected || !clientId || !clientSecret || !jwtSecret) return NextResponse.redirect(new URL("/auth/login?error=google", request.url));
  try {
    jwt.verify(state, jwtSecret);
    const redirectUri = new URL("/api/auth/google/callback", request.url).toString();
    const tokenResponse = await fetch("https://oauth2.googleapis.com/token", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ code, client_id: clientId, client_secret: clientSecret, redirect_uri: redirectUri, grant_type: "authorization_code" }) });
    if (!tokenResponse.ok) throw new Error("Google token exchange failed");
    const { access_token } = await tokenResponse.json();
    const profileResponse = await fetch("https://openidconnect.googleapis.com/v1/userinfo", { headers: { Authorization: `Bearer ${access_token}` } });
    const profile = await profileResponse.json();
    if (!profile.email || !profile.sub || !profile.email_verified) throw new Error("Google account email is not verified");
    await connectDB();
    const user = await User.findOneAndUpdate({ email: profile.email.toLowerCase() }, { $set: { fullName: profile.name || profile.email, emailVerified: true, googleId: profile.sub } }, { new: true, upsert: true, setDefaultsOnInsert: true });
    const response = NextResponse.redirect(new URL("/dashboard", request.url));
    setAuthCookie(response, createAuthToken(user)); response.cookies.delete("google_oauth_state");
    return response;
  } catch { return NextResponse.redirect(new URL("/auth/login?error=google", request.url)); }
}
