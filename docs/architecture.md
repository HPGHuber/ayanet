# Architecture

## Application
Next.js App Router provides the CRM interface and server-side API boundary. PostgreSQL stores organizations, contacts, opportunities, source evidence, outreach drafts, tasks and audit events. Prisma is the data-access layer.

## Logical components
1. **Discovery** — searches public institutional and organizational sources; stores source URLs and retrieval timestamps.
2. **Research** — creates structured dossiers; separates verified facts, hypotheses and missing evidence.
3. **Fit scoring** — explainable score based on mission fit, technical relevance, funding fit, geography, timing and evidence quality.
4. **Briefing** — prepares a one-page partner-specific case and suggested ask.
5. **Drafting** — generates channel-specific drafts from approved facts only.
6. **Review gate** — requires an authenticated human to approve each individual external action.
7. **CRM** — tracks organizations, contacts, opportunities, tasks and relationship history.
8. **Audit** — append-only event records for material actions.

## Agent contracts
Agents are advisory. Each agent returns structured JSON with `summary`, `claims`, `sources`, `confidence`, `unknowns` and `recommended_next_action`. Any claim without a source must be marked unverified. Agent outputs never invoke outbound communication tools.

## Integrations
Provider adapters are optional and replaceable: CRM (Attio/HubSpot), email (Gmail), calendar (Google Calendar), public web research and AI model gateway. OAuth tokens remain server-side in a secrets manager. No integration is enabled by default.

## Deployment
Deploy Next.js on Vercel and PostgreSQL on a managed provider selected after data residency and DPA review. Separate development, preview and production environments. Require authenticated access before loading real CRM data.
