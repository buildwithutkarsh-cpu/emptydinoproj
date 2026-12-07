import Link from "next/link";
import Header from "@/components/Header";
import AuthForm from "@/components/AuthForm";
import { Dino, DinoScatter } from "@/components/Dino";
import { getSession } from "@/lib/session";

export const dynamic = "force-dynamic";

const steps = [
  ["01", "Think", "Brainstorm ideas that could help people, communities or the planet. Big, weird or tiny, all welcome."],
  ["02", "Write", "Turn your favourite idea into a README.md: what it is, who it’s for, how it would work."],
  ["03", "Ship", "Publish your README and share it. The idea is the project. Someone else might build it!"],
];
const lists = [
  ["Must have", ["A name and one-line pitch", "The problem it solves", "How it would work"]],
  ["Nice to have", ["A sketch or ASCII art", "Who could build it", "A very good dino joke"]],
  ["Never needed", ["Any actual code", "A finished product", "Permission to dream big"]],
];
const faqs = [
  ["Do I need to know how to code?", "Nope. emptydinoproj is all about the idea and the README.md. The project folder stays empty, like our dino’s tummy."],
  ["What is Overclocked?", "Overclocked is the initiative of DBRA CM SHRI School, Sector 6, Dwarka. emptydinoproj is the program that runs under it, as part of a CSR campaign."],
  ["What does “ship” mean here?", "You finish your README.md and publish it so others can read, learn from and maybe build your idea."],
  ["Who can join?", "Anyone with an email address. Create an account below and start brainstorming."],
];

export default async function Home() {
  const session = await getSession();
  const marquee = Array.from({ length: 16 }, (_, i) => (
    <span key={i}>EMPTYDINOPROJ<Dino w={26} className="mqd" />THINK · WRITE · SHIP<Dino w={26} className="mqd" /></span>
  ));
  return (
    <>
      <Header />
      <main>
        <section className="hero" id="about">
          <DinoScatter count={9} seed={7} />
          <div className="in">
            <div className="tag">Overclocked · DBRA CM SHRI School, Sector 6, Dwarka</div>
            <h1>empty<span>dino</span>proj</h1>
            <p>No code. Just ideas. Dream up a project, write its <b>README.md</b>, and <b>ship</b> it to the world.</p>
            <a className="btn" href="#join">Join the program</a> &nbsp; <a className="btn o" href="#how">See how →</a>
            <div className="term"><b>README.md</b><pre>{`# my-big-idea
> an app that helps neighbours share tools

## why
Because nobody needs 6 drills.

## how it would work
1. post a tool  2. borrow a tool
3. return it with a high five

## status
shipped (the README, anyway)`}</pre></div>
          </div>
        </section>
        <div className="mq" aria-hidden="true"><div>{marquee}</div></div>
        <section className="dk" id="how">
          <DinoScatter count={8} seed={11} />
          <div className="in"><h2>Three steps. Zero code.</h2>
            <div className="grid">{steps.map(([n, t, p]) => (
              <div className="card" key={n}><span className="n">{n}</span><h3>{t}</h3><p>{p}</p></div>))}</div>
          </div>
        </section>
        <section id="ship">
          <DinoScatter count={8} seed={13} />
          <div className="in"><h2>What goes in your README</h2>
            <div className="grid">{lists.map(([t, items]) => (
              <div className="card" key={t}><h3>{t}</h3>
                <ul className="d">{items.map((x) => <li key={x}><Dino w={24} />{x}</li>)}</ul></div>))}</div>
          </div>
        </section>
        <section className="dk" id="faq">
          <DinoScatter count={7} seed={17} />
          <div className="in"><h2>Questions?</h2>
            {faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
        </section>
        <section id="join">
          <DinoScatter count={7} seed={19} />
          <div className="in" style={{ textAlign: "center" }}><h2>Ready to ship an idea?</h2></div>
          <div className="in">
            {session
              ? <div style={{ textAlign: "center" }}><p>You’re signed in as {session.email}.</p><Link className="btn" href="/dashboard">Go to dashboard</Link></div>
              : <AuthForm />}
          </div>
        </section>
      </main>
      <footer className="dk">
        <DinoScatter count={5} seed={23} />
        <div className="in"><p className="px" style={{ fontSize: 26 }}>emptydinoproj · under Overclocked</p>
          <p>Overclocked is an initiative of DBRA CM SHRI School, Sector 6, Dwarka.</p></div>
      </footer>
    </>
  );
}
