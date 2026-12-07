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
  const { data, error } = await db().from("accounts").select("id,name,email,password_hash").eq("email", email).maybeSingle();
  if (error) {
    console.error(error);
    return NextResponse.json({ error: "Something went wrong." }, { status: 500 });
  }
  if (!data || !(await bcrypt.compare(password, data.password_hash))) {
    return NextResponse.json({ error: "Wrong email or password." }, { status: 401 });
  }
  await createSession(data);
  return NextResponse.json({ ok: true });
}
