import { NextResponse } from "next/server";
import { db } from "@/lib/supabase";
import { getSession } from "@/lib/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req) {
  const s = await getSession();
  if (!s) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  const title = String(body.title || "").trim().slice(0, 120);
  const readme = String(body.readme || "").slice(0, 20000);
  if (!title) return NextResponse.json({ error: "Give your idea a title." }, { status: 400 });
  const { error } = await db().from("ideas").insert({ account_id: s.id, title, readme });
  if (error) {
    console.error(error);
    return NextResponse.json({ error: "Could not save." }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}

export async function DELETE(req) {
  const s = await getSession();
  if (!s) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  const id = new URL(req.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id." }, { status: 400 });
  const { error } = await db().from("ideas").delete().eq("id", id).eq("account_id", s.id);
  if (error) {
    console.error(error);
    return NextResponse.json({ error: "Could not delete." }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
