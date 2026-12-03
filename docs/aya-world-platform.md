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
