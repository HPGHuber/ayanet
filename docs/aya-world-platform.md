# AYA WORLD — Global Venture Platform

## Product thesis
AYA is a global venture ecosystem and collaboration platform. It helps founders, companies, investors, universities, public institutions, foundations and communities discover one another and build together. Ventures remain independent; AYA provides shared discovery, trust, collaboration and infrastructure.

## Product surfaces
1. Public ecosystem home and venture directory.
2. Venture profiles: mission, team, stage, needs, milestones, evidence, links and contact preferences.
3. Member identity and organization profiles with privacy controls.
4. Collaboration graph: people, ventures, institutions, technologies and opportunities.
5. Capital and opportunity marketplace: grants, investment mandates, procurement, accelerators and research calls.
6. Partner workspace / CRM with research provenance, explainable fit and human-reviewed outreach.
7. Project rooms: milestones, tasks, documents, decisions and contribution history.
8. FutureMultiverse: immersive digital venues, events and spatial experiences.
9. Impact reporting: outcomes, methodology, evidence and independent verification.
10. Open API and integration layer connecting WODA:ONCE, AYA.WORLD, wallet/payment providers and external venture tools.

## First release delivered
- Responsive public landing page and venture directory.
- Search across venture names, descriptions, categories and tags.
- Category filters for Technology, Platform, Infrastructure and Impact.
- Nine founding ecosystem concepts, each explicitly marked with indicative maturity labels.
- Network audiences, product principles and join/contact entry point.
- Existing Partner Engine preserved at /partner-engine.

## Data integrity
The nine entries are ecosystem concepts based on the AYA brief, not proof of incorporated entities, operational products, funding, partnerships or revenue. The public directory must distinguish concept, prototype, pilot, live product and archived. Never publish invented team members, metrics, funding, customer logos, endorsements or commitments.

## Proposed technical architecture
- Web: Next.js App Router, TypeScript, accessible responsive UI.
- Domain modules: ventures, organizations, people, opportunities, projects, collaboration, events, impact and governance.
- Data: PostgreSQL + Prisma; tenant-aware organization membership and explicit access control.
- Identity: OIDC / passkeys initially; later OpenID4VCI/VP and selective-disclosure credentials through AYA.WORLD / walt.id where justified.
- Interoperability: versioned REST/OpenAPI and event/webhook contracts; WODA:ONCE adapters must not be a single point of failure.
- Search: PostgreSQL full-text first; dedicated search index only when scale requires it.
- Files: object storage with malware scanning, retention and signed access.
- AI: research and drafting copilot with source citations, confidence, review queue and no autonomous external actions.
- Analytics: privacy-preserving product analytics and evidence-based impact reporting.
- Hosting: Vercel web tier; managed PostgreSQL and object storage in an EU region for EU-first pilots.

## Trust, safety and governance
- Private by default for member and contact data; public publishing is an explicit action.
- Organization administrators cannot silently take ownership of personal identity data.
- Separate platform operator, venture owner, reviewer and contributor permissions.
- Human approval for outbound contact, applications, commitments and public claims.
- Audit log for permission changes, approvals, publication and data exports.
- GDPR lawful basis, data minimization, access/export/correction/deletion workflows, retention schedules and processor agreements.
- No token, financial product, investment solicitation or payment service is implied by a venture listing; regulated services require separate licensed providers and legal review.
- Open standards and portability; no funder or vendor receives exclusive control of user data or platform governance.

## Delivery roadmap
### Phase 1 — Discover (current)
Public home, searchable venture directory, clear status labels, partner workspace preserved.
### Phase 2 — Profiles and participation
Venture/organization profiles, verified ownership, member accounts, submission and moderation workflow.
### Phase 3 — Collaboration
Project rooms, tasks, milestones, document sharing, introductions and activity history.
### Phase 4 — Capital and opportunities
Funding/opportunity listings, eligibility metadata, matching and human-reviewed application support.
### Phase 5 — FutureMultiverse
Digital venues, events, exhibition spaces and links between physical and digital participation.
### Phase 6 — Global interoperability
Open APIs, federation, credential integrations, regional deployments, localization and independent governance.

## Scale strategy
Do not optimize for vanity counts. Grow through useful density: trusted profiles, quality opportunities, successful introductions, active projects and verified outcomes. Launch focused regional/sector communities, then federate them through common protocols and portable data. Publish transparent metrics with definitions and anti-gaming controls.

## License and stewardship
The existing repository describes AGPL-3.0-only as proposed; verify the actual LICENSE file, third-party notices, trademarks and contributor rights before representing the project as fully open source. Governance and any commercial dual licensing require legal review.


## Human Potential Economy
AYA's human development layer connects purpose, capability, livelihood, belonging, optional inner development and contribution. It is pluralistic and non-denominational: religious, spiritual, philosophical and secular worldviews are welcome. No belief test, spiritual ranking, coercive practice or inference from sensitive belief data is permitted. Free entry, accessibility, multilingual design and user control are foundational product requirements.

## AYA RE:GEN — Venture Renewal Engine
A structured workflow to help preserve valuable capability when a company fails or needs restructuring. It maps legal status, people and skills, IP title and licenses, equipment, suppliers, customer commitments, product safety, liabilities and financing needs. It then evaluates lawful options: going-concern restructuring, asset purchase, IP licensing, employee-led spinout, merger, supplier consortium, technology transfer or orderly closure. AYA is a matching and coordination layer, not an insolvency administrator, broker, law firm or guarantor of rescue.

### Renewal stages
1. Stabilize: establish legal/insolvency status, immediate safety and continuity obligations, cash needs and decision authority.
2. Preserve: inventory assets, IP, know-how, teams, equipment, suppliers, contracts and customer obligations with clear ownership and permissions.
3. Reframe: validate customer demand, smallest viable product, unit economics, regulatory pathway and credible operating model.
4. Reassemble: match qualified founders, employees, rights holders, buyers, investors, operators, research institutions and pilot customers.
5. Pilot: define technical, safety, commercial and impact gates with accountable owners and evidence.
6. Rebuild: establish independent governance, clean IP chain of title, funding, employment arrangements and transparent reporting.

### Case study accuracy (research snapshot: 3 December 2026)
- Lilium: PLUTA announced on 15 October 2025 that the Lilium patent and registered IP portfolio was sold to Archer Aviation. Any AYA renewal concept must not imply those patents are available; it should focus only on rights and capabilities that are independently verified as unencumbered or properly licensed. Current subsidiary insolvency records and any later transactions must be rechecked before action.
- Sono Solar / Sono Motors GmbH: Sono Solar announced on 3 August 2026 that Sono Motors GmbH would cease operations effective 31 July 2026 and enter insolvency proceedings, and that the Sono Solar brand, B2B business and IP portfolio were up for sale. This is a dated announcement, not proof that assets remain available today. Verify current administrator, sale status, ownership, warranties, contracts and liabilities before any approach.

### Re:Gen guardrails
- No promise of rescue, jobs, returns, regulatory approval or continuity.
- Verify insolvency administrator authority, creditor processes, IP ownership, licenses, security interests, employee rights and customer obligations.
- Respect privacy, works councils, collective rights and lawful access to employee information.
- Require independent technical, safety, environmental, commercial and legal diligence.
- Disclose conflicts of interest, beneficial ownership, related-party arrangements, fees and decision rights.
- Do not use spirituality or impact language to bypass evidence or financial accountability.
- Capital raising, securities, investment advice, regulated financial services and insolvency transactions require appropriate licensed and qualified professionals.

## Human Potential product principles
- Universal access: low-friction, accessible, multilingual participation and a useful free core.
- Pluralism: no religious affiliation required; reflective/spiritual features are optional and user-selected.
- Data minimization: never infer, score, sell or expose religious or philosophical beliefs, health status or other sensitive traits for matching.
- Agency: people control their identity, profile visibility, contributions and contact preferences.
- Dignity: fair work, transparent terms, consent and non-discrimination.
- Evidence: claims about social, environmental and economic outcomes require a method and supporting evidence.
