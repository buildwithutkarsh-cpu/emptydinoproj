import { redirect } from "next/navigation";
import Header from "@/components/Header";
import IdeaPad from "@/components/IdeaPad";
import SignOut from "@/components/SignOut";
import { DinoScatter } from "@/components/Dino";
import { db } from "@/lib/supabase";
import { getSession } from "@/lib/session";

export const dynamic = "force-dynamic";
export const metadata = { title: "Dashboard · emptydinoproj" };

export default async function Dashboard() {
  const session = await getSession();
  if (!session) redirect("/#join");
  const { data: ideas } = await db().from("ideas").select("id,title,readme,created_at")
    .eq("account_id", session.id).order("created_at", { ascending: false });
  return (
    <>
      <Header />
      <section className="hero" style={{ textAlign: "left" }}>
        <DinoScatter count={9} seed={21} />
        <div className="in">
          <h1 style={{ fontSize: "clamp(36px,7vw,72px)" }}>Hey {session.name || session.email}!</h1>
          <p style={{ margin: "18px 0 28px" }}>Think of an idea. Write the README. Ship it. No code needed.</p>
          <IdeaPad ideas={ideas || []} />
          <div style={{ marginTop: 48 }}><SignOut /></div>
        </div>
      </section>
    </>
  );
}
