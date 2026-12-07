import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { db } from "@/lib/supabase";
import { createSession } from "@/lib/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req) {
  const body = await req.json().catch(() => ({}));
  const email = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");
  const name = String(body.name || "").trim().slice(0, 80);
  if (!/^\S+@\S+\.\S+$/.test(email)) return NextResponse.json({ error: "Enter a valid email." }, { status: 400 });
  if (password.length < 8) return NextResponse.json({ error: "Password needs 8+ characters." }, { status: 400 });

  const password_hash = await bcrypt.hash(password, 10);
  const { data, error } = await db().from("accounts").insert({ email, name, password_hash }).select("id,name,email").single();
  if (error) {
    if (error.code === "23505") return NextResponse.json({ error: "That email already has an account. Try signing in." }, { status: 409 });
    console.error(error);
    return NextResponse.json({ error: "Could not create account." }, { status: 500 });
  }
  await createSession(data);
  return NextResponse.json({ ok: true });
}
