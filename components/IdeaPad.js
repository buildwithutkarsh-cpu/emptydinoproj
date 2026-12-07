"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function IdeaPad({ ideas }) {
  const router = useRouter();
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  async function save(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setBusy(true);
    setMsg("");
    const res = await fetch("/api/ideas", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
    });
    setBusy(false);
    if (!res.ok) return setMsg((await res.json().catch(() => ({}))).error || "Could not save.");
    form.reset();
    router.refresh();
  }

  async function remove(id) {
    if (!window.confirm("Delete this idea?")) return;
    await fetch(`/api/ideas?id=${id}`, { method: "DELETE" });
    router.refresh();
  }

  return (
    <>
      <form onSubmit={save} className="pad">
        <label htmlFor="title">Idea title</label>
        <input id="title" name="title" required maxLength={120} placeholder="my-big-idea" />
        <label htmlFor="readme">README.md</label>
        <textarea id="readme" name="readme" rows={10} maxLength={20000} placeholder={"# my-big-idea\n\n## why\n\n## how it would work\n"} />
        <button className="btn" disabled={busy}>Save idea</button>
        <div className="msg" role="status">{msg}</div>
      </form>
      <h2 style={{ marginTop: 56 }}>Your ideas</h2>
      {ideas.length === 0 && <p>Nothing here yet. Write your first README above!</p>}
      <div className="grid">
        {ideas.map((i) => (
          <article className="card" key={i.id}>
            <h3>{i.title}</h3>
            <pre className="rd">{i.readme}</pre>
            <button className="btn o sm" onClick={() => remove(i.id)}>Delete</button>
          </article>
        ))}
      </div>
    </>
  );
}
