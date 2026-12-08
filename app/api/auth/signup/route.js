import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { db, explain } from "@/lib/supabase";
import { createSession } from "@/lib/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const fail = (error, status = 500) => NextResponse.json({ error }, { status });

export async function POST(req) {
  try {
    const body = await req.json().catch(() => ({}));
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    const name = String(body.name || "").trim().slice(0, 80);
    if (!/^\S+@\S+\.\S+$/.test(email)) return fail("Enter a valid email.", 400);
    if (password.length < 8) return fail("Password needs 8+ characters.", 400);

    const password_hash = await bcrypt.hash(password, 10);
    const { data, error } = await db()
      .from("accounts")
      .insert({ email, name, password_hash })
      .select("id,name,email")
      .single();
    if (error) {
      if (error.code === "23505") return fail("That email already has an account. Try signing in.", 409);
      console.error("signup:", error);
      return fail(explain(error));
    }
    await createSession(data);
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("signup:", e);
    return fail(explain(e));
  }
}
