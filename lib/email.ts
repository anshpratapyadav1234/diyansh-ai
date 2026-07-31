export async function sendVerificationEmail({ email, code, purpose }: { email: string; code: string; purpose: "verify" | "reset" }) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  if (!apiKey || !from) throw new Error("Email delivery is not configured. Set RESEND_API_KEY and EMAIL_FROM.");

  const subject = purpose === "verify" ? "Verify your DIYANSH AI email" : "Reset your DIYANSH AI password";
  const message = purpose === "verify"
    ? "Use this code to verify your email and activate your account."
    : "Use this code to reset your password.";
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [email], subject, text: `${message}\n\nCode: ${code}\n\nThis code expires in 10 minutes.` }),
  });
  if (!response.ok) throw new Error("Could not send verification email.");
}
