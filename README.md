# AYA UNION Partner Engine

Global partnership CRM and AI copilot for AYA UNION. Operating mode: **Copilot**. Scope: **Global**. External contact policy: **human review required**.

## Product scope
- Global partner and funder CRM
- Research dossiers with source provenance and confidence
- Partner-fit scoring with explainable criteria
- AI-generated briefing and outreach drafts
- Human approval queue; no automatic sending
- Pipeline, tasks, meetings and audit trail

## Stack
- Next.js App Router + TypeScript
- PostgreSQL + Prisma
- Zod validation
- Provider-neutral AI adapter (no model key required for the initial UI)
- Optional CRM/email/calendar integrations behind explicit connections

## Local development
1. Copy `.env.example` to `.env`.
2. Set `DATABASE_URL` to a PostgreSQL database.
3. Install dependencies with `npm install`.
4. Run `npx prisma generate` and `npx prisma migrate dev`.
5. Run `npm run dev`.

The dashboard currently contains illustrative sample records. They are clearly marked as demo data and are not real partner commitments or verified leads.

## Non-negotiable safety rules
- The AI may research, summarize, score, recommend and draft.
- The AI must never send an email, submit an application, sign an agreement or make a funding commitment.
- Every outbound item requires an explicit human approval action.
- Never fabricate contacts, funding history, partnerships, endorsements or commitments.
- Store source URLs, retrieval date, evidence excerpt and confidence for factual claims.
- Respect data minimization, lawful basis, retention and opt-out requirements.
- No scraping behind logins, bypassing access controls or bulk unsolicited outreach.

## License
Application code: AGPL-3.0-only (proposed; legal review before public release). Commercial licensing, if offered, must not weaken the public-interest governance commitments. See `docs/governance.md`.
