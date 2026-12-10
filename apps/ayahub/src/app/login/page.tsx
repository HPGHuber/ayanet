"use client";

import { FormEvent, useState } from "react";

export default function LoginPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const setup = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("setup");

  async function submit(event: FormEvent) {
    event.preventDefault();
    setBusy(true); setError("");
    try {
      const response = await fetch("/api/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Login failed.");
      window.location.href = "/";
    } catch (e) { setError(e instanceof Error ? e.message : "Login failed."); }
    finally { setBusy(false); }
  }

  return <main className="login-shell">
    <div className="login-card">
      <div className="brand-mark">A</div>
      <p className="eyebrow">PRIVATE WORKSPACE</p>
      <h1>Welcome to <span>AYAHUB</span></h1>
      <p className="muted">One intelligence. Every project.</p>
      {setup && <div className="notice">Private access is fail-closed. Add <code>AYAHUB_ACCESS_PASSWORD</code> and <code>AYAHUB_SESSION_SECRET</code> to the Vercel project environment before signing in.</div>}
      <form onSubmit={submit}>
        <label htmlFor="password">Access phrase</label>
        <input id="password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Your private access phrase" required />
        {error && <p className="error">{error}</p>}
        <button className="primary full" disabled={busy || !password}>{busy ? "Checking…" : "Enter AYAHUB"} <span>→</span></button>
      </form>
      <p className="tiny muted">Private by default · No advertising · Your keys stay server-side</p>
    </div>
  </main>;
}
