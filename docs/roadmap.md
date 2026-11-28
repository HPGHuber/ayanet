# Implementation Roadmap

## Phase 0 — Foundation (current)
- Repository and product documentation
- Data model and visual dashboard shell
- Copilot policy and human review boundary

## Phase 1 — Working private CRM
- Authentication and role-based access
- PostgreSQL provisioning and Prisma migrations
- Organization/contact/opportunity CRUD
- Search, filters, deduplication and CSV import/export
- Audit events and retention controls

## Phase 2 — Research copilot
- Public-source discovery adapter
- Evidence capture and source verification
- Organization dossier generation
- Explainable fit scoring and review of evidence quality

## Phase 3 — Outreach copilot
- Brief and email draft generation
- Item-level review queue
- Gmail draft integration (draft-only initially)
- Approval invalidation when a draft changes
- Explicit send action only after final confirmation

## Phase 4 — Global operations
- Funding calendar and eligibility tracker
- Multi-language briefs
- CRM and calendar integrations
- Organization portal and partner intake form
- Analytics and exportable impact reporting

## Release gates
No production personal data before authentication, access control, DPA review, security review and backup/restore test. No outbound sending until item-level review, audit logging, suppression checks and jurisdiction-specific legal review are complete.
