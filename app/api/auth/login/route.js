import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { db } from "@/lib/supabase";
import { createSessionToken, setSessionCookie } from "@/lib/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req) {
  try {
    const body = await req.json().catch(() => ({}));
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
    }

    const { data, error } = await db()
      .from("accounts")
      .select("id,name,email,password_hash")
      .eq("email", email)
      .maybeSingle();

    if (error) {
      console.error("Login DB error:", error);
      return NextResponse.json({ error: "Something went wrong." }, { status: 500 });
    }

    if (!data || !(await bcrypt.compare(password, data.password_hash))) {
      return NextResponse.json({ error: "Wrong email or password." }, { status: 401 });
    }

    const token = await createSessionToken(data);
    const res = NextResponse.json({ ok: true });
    setSessionCookie(res, token);
    return res;
  } catch (err) {
    console.error("Login error:", err);
    return NextResponse.json(
      { error: err.message?.includes("SESSION_SECRET") ? "Server misconfigured." : "Something went wrong." },
      { status: 500 }
    );
  }
}
