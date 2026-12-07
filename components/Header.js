import Link from "next/link";
import { Dino } from "./Dino";
import { getSession } from "@/lib/session";

export default async function Header() {
  const session = await getSession();
  return (
    <>
      <a className="flag" href="/#about">Over&shy;clocked</a>
      <header>
        <Link className="logo" href="/"><Dino w={30} />emptydinoproj</Link>
        <nav>
          <a href="/#how">How it works</a>
          <a href="/#ship">What you ship</a>
          <a href="/#faq">FAQ</a>
          {session
            ? <Link className="btn sm" href="/dashboard">Dashboard</Link>
            : <Link className="btn sm" href="/#join">Sign in</Link>}
        </nav>
      </header>
    </>
  );
}
