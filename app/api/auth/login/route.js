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
    if (!email || !password) return fail("Enter your email and password.", 400);

    const { data, error } = await db()
      .from("accounts")
      .select("id,name,email,password_hash")
      .eq("email", email)
      .maybeSingle();
    if (error) {
      console.error("login:", error);
      return fail(explain(error));
    }
    if (!data || !(await bcrypt.compare(password, data.password_hash))) {
      return fail("Wrong email or password.", 401);
    }
    await createSession(data);
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("login:", e);
    return fail(explain(e));
  }
}
