"use client";

import { FormEvent, useEffect, useState } from "react";

type Provider = "openai" | "gemini";
type Message = { role: "user" | "assistant"; content: string };
type Status = { providers: { openai: boolean; gemini: boolean }; bridges: { antigravity: boolean; github: boolean; vercel: boolean } };

const projects = [
  { name: "AYA", detail: "Identity · Wallet · World", tone: "mint", tag: "CORE" },
  { name: "NECO", detail: "Public money · Basic income", tone: "gold", tag: "ECONOMY" },
  { name: "EURO+", detail: "EUDI · EUBI · Digital public infrastructure", tone: "blue", tag: "EUROPE" },
  { name: "WODA:ONCE", detail: "Open infrastructure · Democracy OS", tone: "violet", tag: "KERNEL" },
];

export default function Home() {
  const [provider, setProvider] = useState<Provider>("gemini");
  const [prompt, setPrompt] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<Status | null>(null);
  const [section, setSection] = useState("Command");
  const [error, setError] = useState("");

  useEffect(() => { fetch("/api/status").then(r => r.json()).then(setStatus).catch(() => null); }, []);

  async function send(event: FormEvent) {
    event.preventDefault();
    if (!prompt.trim() || busy) return;
    const next = [...messages, { role: "user" as const, content: prompt.trim() }];
    setMessages(next); setPrompt(""); setBusy(true); setError("");
    try {
      const response = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ provider, messages: next }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Request failed.");
      setMessages([...next, { role: "assistant", content: data.content }]);
    } catch (e) { setError(e instanceof Error ? e.message : "Something went wrong."); }
    finally { setBusy(false); }
  }

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.href = "/login";
  }

  const nav = ["Command", "Agents", "Projects", "Workflows", "Knowledge", "Connections"];
  return <main className="app-shell">
    <aside className="sidebar">
      <a className="brand" href="#"><span className="brand-mark small">A</span><span>AYA<span className="brand-light">HUB</span><small>PRIVATE WORKSPACE</small></span></a>
      <div className="workspace-label">WORKSPACE</div>
      <nav>{nav.map((item, i) => <button key={item} className={section === item ? "nav-item active" : "nav-item"} onClick={() => setSection(item)}><span className="nav-icon">{["⌘","✳","▦","↗","◇","⚙"][i]}</span>{item}{item === "Agents" && <span className="nav-soon">3</span>}</button>)}</nav>
      <div className="sidebar-bottom">
        <div className="profile"><div className="avatar">H</div><div><strong>Founder</strong><small>Private access</small></div><button className="icon-button" onClick={logout} aria-label="Sign out">↗</button></div>
        <div className="version">AYAHUB GENESIS · 0.1.0</div>
      </div>
    </aside>

    <section className="main-panel">
      <header className="topbar">
        <div className="crumb">AYA ECOSYSTEM <span>/</span> <strong>{section}</strong></div>
        <div className="top-actions"><span className="secure-dot"/> PRIVATE SESSION <button className="mobile-logout" onClick={logout}>Sign out</button></div>
      </header>

      {section === "Command" ? <div className="content">
        <div className="welcome-row"><div><p className="eyebrow">THURSDAY · YOUR WORKSPACE</p><h1>Good to have you<br/><em>back.</em></h1><p className="intro">One place to think, build and move every AYA project forward.</p></div><div className="orbit"><div className="orbit-core">A</div><span className="orbit-node n1">GPT</span><span className="orbit-node n2">G</span><span className="orbit-node n3">AG</span></div></div>

        <div className="section-head"><div><p className="eyebrow">YOUR INTELLIGENCE LAYER</p><h2>AI Command</h2></div><span className="live-pill"><i/> READY</span></div>
        <div className="command-card">
          <div className="command-top"><div className="command-label"><span className="spark">✳</span> NEW CONVERSATION</div><div className="provider-switch"><button className={provider === "gemini" ? "selected" : ""} onClick={() => setProvider("gemini")}>Gemini</button><button className={provider === "openai" ? "selected" : ""} onClick={() => setProvider("openai")}>OpenAI</button></div></div>
          <div className="chat-log">{messages.length === 0 ? <div className="empty-chat"><div className="empty-symbol">✳</div><strong>What shall we build today?</strong><span>Ask a question, explore an idea or give your AI a task.</span></div> : messages.map((m, i) => <div key={i} className={"message " + m.role}><span className="message-role">{m.role === "user" ? "YOU" : provider.toUpperCase()}</span><p>{m.content}</p></div>)}
          {busy && <div className="typing">Thinking<span> ···</span></div>}
          {error && <div className="error inline-error">{error}</div>}
          </div>
          <form className="composer" onSubmit={send}><textarea value={prompt} onChange={e => setPrompt(e.target.value)} placeholder="Message your intelligence layer…" rows={2} onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); e.currentTarget.form?.requestSubmit(); } }}/><div className="composer-bottom"><span>↵ Send · Shift + ↵ New line</span><button className="send-button" disabled={busy || !prompt.trim()} aria-label="Send message">↑</button></div></form>
        </div>

        <div className="section-head project-heading"><div><p className="eyebrow">CONNECTED INITIATIVES</p><h2>Your projects</h2></div><button className="text-button" onClick={() => setSection("Projects")}>View all ↗</button></div>
        <div className="project-grid">{projects.map(p => <button className="project-card" key={p.name} onClick={() => setSection("Projects")}><div className={"project-symbol " + p.tone}>{p.name.slice(0,1)}</div><span className="project-tag">{p.tag}</span><strong>{p.name}</strong><small>{p.detail}</small><span className="card-arrow">↗</span></button>)}</div>
        <div className="section-head"><div><p className="eyebrow">SYSTEM OVERVIEW</p><h2>Connections</h2></div><button className="text-button" onClick={() => setSection("Connections")}>Manage ↗</button></div>
        <div className="connection-grid">
          <Connection name="Gemini API" desc="Google AI Studio" active={status?.providers.gemini} />
          <Connection name="OpenAI API" desc="OpenAI models" active={status?.providers.openai} />
          <Connection name="Antigravity" desc="Remote coding bridge" active={status?.bridges.antigravity} />
          <Connection name="GitHub" desc="Source control" active={status?.bridges.github} />
        </div>
      </div> : <div className="content subpage"><p className="eyebrow">AYA WORKSPACE</p><h1>{section}</h1><p className="intro">{section === "Agents" ? "Your AI collaborators and their capabilities." : section === "Projects" ? "One workspace for the initiatives that shape the AYA ecosystem." : section === "Connections" ? "Provider credentials are stored as server-side environment variables. Only connection status is displayed here." : "A shared place for project context, tasks and decisions."}</p>
        {section === "Projects" ? <div className="project-grid">{projects.map(p => <div className="project-card static" key={p.name}><div className={"project-symbol " + p.tone}>{p.name.slice(0,1)}</div><span className="project-tag">{p.tag}</span><strong>{p.name}</strong><small>{p.detail}</small></div>)}</div> : <div className="connection-grid">{[
          ["ChatGPT / OpenAI API", status?.providers.openai], ["Google Gemini API", status?.providers.gemini], ["Antigravity Remote Agent", status?.bridges.antigravity], ["GitHub integration", status?.bridges.github], ["Vercel integration", status?.bridges.vercel]
        ].map(([name, active]) => <div className="connection-card" key={String(name)}><div className="connection-icon">✳</div><div><strong>{String(name)}</strong><small>{active ? "Connected" : "Not configured"}</small></div><span className={active ? "status on" : "status"}>{active ? "READY" : "PENDING"}</span></div>)}</div>}
        <div className="roadmap-note"><strong>Genesis release</strong><p>Navigation and connection panels are live. Antigravity remote execution, GitHub OAuth and persistent project memory are the next integration milestones; they are not represented as connected until their credentials and bridge are configured.</p></div>
      </div>}
      <footer className="footer"><span>AYAHUB · ONE INTELLIGENCE. EVERY PROJECT.</span><span>PRIVATE BY DEFAULT · OPEN SOURCE</span></footer>
    </section>
  </main>;
}

function Connection({ name, desc, active }: { name: string; desc: string; active?: boolean }) {
  return <div className="connection-card"><div className="connection-icon">✳</div><div><strong>{name}</strong><small>{desc}</small></div><span className={active ? "status on" : "status"}>{active ? "READY" : "PENDING"}</span></div>;
}
