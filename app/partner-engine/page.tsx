const partners = [
  {name:"European Commission · DIGITAL",type:"Public funding",region:"European Union",fit:96,stage:"Researching",note:"Digital identity, interoperability and public digital infrastructure"},
  {name:"Sovereign Tech Agency",type:"Open-source funder",region:"Germany",fit:94,stage:"Qualified",note:"Critical open-source components and digital sovereignty"},
  {name:"NLnet Foundation",type:"Open internet funder",region:"Netherlands / Global",fit:92,stage:"Researching",note:"Open protocols, privacy and internet infrastructure"},
  {name:"Giesecke+Devrient",type:"Technology partner",region:"Germany / Global",fit:89,stage:"Identified",note:"Identity, secure credentials and payment technology"},
  {name:"Luminate",type:"Impact funder",region:"Global",fit:85,stage:"Identified",note:"Digital rights, civic participation and democracy"}
];
const tasks = [
  ["Verify current NGI open-call eligibility","Funding research","High"],
  ["Prepare EUDI interoperability concept note","Institutional partnership","High"],
  ["Map G+D digital identity partnership entry points","Technology partner","Medium"],
  ["Draft AYA founding consortium one-pager","Core materials","High"]
];
const pipeline = [{name:"Identified",count:18},{name:"Researching",count:12},{name:"Qualified",count:7},{name:"Brief ready",count:4},{name:"Review required",count:3},{name:"In conversation",count:0}];
export default function Home(){
  return <div className="shell">
    <aside className="sidebar">
      <div className="brand">AYA UNION<small>PARTNER ENGINE</small></div>
      <nav className="nav">
        <a className="active" href="#">◫ &nbsp; Overview</a><a href="#partners">◎ &nbsp; Partner CRM</a><a href="#opportunities">◇ &nbsp; Funding opportunities</a><a href="#review">✉ &nbsp; Review queue</a><a href="#tasks">✓ &nbsp; Tasks & follow-ups</a><a href="#governance">⚙ &nbsp; Governance</a>
      </nav>
      <div className="sidebarNote"><b>OPERATING MODE</b><br/>Copilot · Global discovery<br/>Human review required<br/><br/><b>SAFETY GATE</b><br/>No external messages are sent from this dashboard. Every contact requires explicit human approval.</div>
    </aside>
    <main className="main">
      <div className="top"><div><div className="eyebrow">Global partnership intelligence</div><h1 className="h1">Good evening. Let's build the network.</h1><div className="sub">Your command center for funding, technology and founding partners.</div></div><span className="pill">● Copilot active · outbound locked</span></div>
      <div className="notice"><b>Demo workspace:</b> the organizations below are illustrative research targets, not verified leads, confirmed contacts, funding eligibility or partner commitments. Verify each claim and source before outreach.</div>
      <section className="cards">
        <div className="card"><div className="metric">44</div><div className="label">Demo CRM records</div></div>
        <div className="card"><div className="metric">7</div><div className="label">Qualified targets</div></div>
        <div className="card"><div className="metric">3</div><div className="label">Drafts awaiting review</div></div>
        <div className="card"><div className="metric">0</div><div className="label">Confirmed commitments</div></div>
      </section>
      <div className="grid2">
        <section id="partners">
          <div className="sectionHead"><h2>Priority partner targets</h2><span className="muted" style={{fontSize:11}}>Illustrative shortlist</span></div>
          <div className="panel tableWrap"><table className="table"><thead><tr><th>Organization</th><th>Type / region</th><th>Fit</th><th>Stage</th></tr></thead><tbody>{partners.map(p=><tr key={p.name}><td><div className="org">{p.name}</div><div className="muted" style={{marginTop:4}}>{p.note}</div></td><td>{p.type}<br/><span className="muted">{p.region}</span></td><td className="score">{p.fit}</td><td><span className="stage">{p.stage}</span></td></tr>)}</tbody></table></div>
        </section>
        <section id="tasks">
          <div className="sectionHead"><h2>Next best actions</h2></div>
          <div className="panel list">{tasks.map(([title,kind,priority])=><div className="listItem" key={title}><div><b>{title}</b><span className="muted">{kind}</span></div><span className="stage">{priority}</span></div>)}</div>
        </section>
      </div>
      <section id="opportunities">
        <div className="sectionHead"><h2>Partner pipeline</h2><span className="muted" style={{fontSize:11}}>Sample planning data · not live CRM metrics</span></div>
        <div className="panel list">{pipeline.map(p=><div key={p.name}><div className="listItem"><b>{p.name}</b><span className="muted">{p.count}</span></div><div className="bar"><span style={{width:(p.count/18*100)+"%"}}/></div></div>)}</div>
      </section>
      <section id="review">
        <div className="sectionHead"><h2>Human review queue</h2><span className="pill">Outbound disabled</span></div>
        <div className="panel"><div className="org">No live outbound drafts yet</div><p className="sub">The review queue will hold generated emails, funding applications and partnership proposals. Each item must show its recipient, source evidence, claims to verify and approval history before it can be released.</p><button className="btn" disabled>Review and approve · not configured</button></div>
      </section>
      <section id="governance"><div className="sectionHead"><h2>Operating principles</h2></div><div className="panel sub">Human approval before every external contact · source-backed research · no fabricated endorsements · no sale of personal data · least-privilege integrations · audit trail for approvals and decisions.</div></section>
      <div className="footer">AYA UNION · PARTNER ENGINE · FOUNDATION BUILD 0.1.0 · GLOBAL / COPILOT / HUMAN REVIEW</div>
    </main>
  </div>
}