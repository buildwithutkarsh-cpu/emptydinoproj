import { NextResponse } from "next/server";
import { destroySession } from "@/lib/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST() {
  try {
    destroySession();
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("logout:", e);
    return NextResponse.json({ error: "Could not sign out." }, { status: 500 });
  }
}
