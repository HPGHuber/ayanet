# AYA WORLD × AngelList — Partnership and Integration Brief

## Partnership thesis
AYA WORLD is the discovery, preparation and collaboration layer for a global venture ecosystem. AngelList may provide specialist private-market infrastructure for eligible venture funds and SPVs. The relationship should be complementary: AYA remains independent and open; AngelList remains the provider and operator of any contracted financial infrastructure.

No partnership, endorsement, API access, referral arrangement or funding commitment is implied until signed by both parties.

## Proposed collaboration tracks

### 1. Preferred Partner Program
Request an introductory discussion through https://www.angellist.com/partnerships.
Explore whether AYA can qualify as a technology, sourcing, venture-readiness or ecosystem partner, and whether AngelList supports a formal referral or integration arrangement.

### 2. Fund and SPV infrastructure
For eligible venture managers, explore AngelList fund administration and SPV infrastructure:
- Formation and administration
- Digital subscriptions and investor onboarding
- KYC/AML and investor accreditation workflows
- Capital calls, distributions, accounting and reporting
- Investor portals and data rooms

AngelList eligibility, geography, structure, fees and legal requirements must be assessed deal by deal. Do not promise funding or imply that an AYA listing is an AngelList-approved offering.

### 3. AngelList Link / MCP
Explore an internal, OAuth-authorized, read-oriented connector for fund managers and AYA's partner copilot. Initial use cases:
- Find and read authorized firms, vehicles, assets and capital accounts
- Retrieve relevant financial statements and fund documents
- Summarize portfolio/fund information with source links
- Prepare draft portfolio updates for human review

Do not assume write access or public application embedding. Confirm available tools, permissions, rate limits, commercial terms and data-processing terms with AngelList.

### 4. AYA RE:GEN
AYA coordinates the renewal workflow: legal status, asset/IP provenance, talent, equipment, suppliers, customer demand, operating model and pilot readiness. Qualified legal, insolvency, financial and technical parties execute regulated transactions. AngelList may be relevant only where its structures and eligibility fit the specific transaction.

## Integration architecture
- AYA remains system of record for public venture profiles, consent, collaboration and impact evidence.
- AngelList remains system of record for its own fund administration, investor onboarding, financial records and regulated workflows.
- Use explicit OAuth authorization and scoped permissions for any AngelList Link connection.
- Exchange only minimum necessary data; prefer references and approved summaries over copying investor-level records.
- Keep secrets server-side. Never place OAuth tokens or financial records in browser code.
- Record consent, access, export, publication and approval events in an audit log.
- Human review required for external sharing, investor communications, introductions, fundraising materials and transactions.
- No autonomous investment solicitation, investor targeting, subscription acceptance, capital movement or transaction execution.

## EU-first safeguards
- Obtain specialist advice on GDPR roles, international transfers, data-processing agreements, retention and data-subject rights.
- Confirm whether each AngelList service is available for the relevant entity, fund manager, investor and jurisdiction.
- Do not assume US SPV/fund structures or US investor-accreditation workflows can be used for European offerings.
- Keep public venture discovery separate from securities offers and regulated investment activity.
- Use an appropriately authorized provider for any regulated EU financial service.

## Suggested first 90 days

### Days 1–15: readiness and introduction
- Prepare AYA company and product overview, ownership and governance information.
- Publish accurate product maturity labels and remove unsupported partner, traction or funding claims.
- Prepare a concise partner deck and architecture diagram.
- Submit a Preferred Partner enquiry and request a technical discovery call.

### Days 16–30: fit assessment
- Clarify partner-program eligibility, referral economics, integration options, supported jurisdictions and commercial terms.
- Identify one legally suitable pilot fund manager or venture operator.
- Review AngelList Link scope and OAuth access with an authorized account holder.

### Days 31–60: controlled pilot
- Pilot read-only fund data access in a restricted internal workspace if approved.
- Map data fields, permissions, audit events and deletion/retention rules.
- Test one venture-readiness or portfolio-reporting workflow with synthetic or authorized data.

### Days 61–90: launch decision
- Complete security, privacy, legal and operational review.
- Agree written terms and responsibilities.
- Publish only verified integration capabilities.
- Expand to investor-facing workflows only after jurisdictional and regulatory approval.

## Launch gate for AYA
The public AYA discovery site may launch as an explicitly labelled early-access prototype once its production build passes, the public contact route works, venture statuses are accurate, privacy/legal pages are published and monitoring/backup ownership is assigned.

Do not describe AYA as a live marketplace, investment platform, fund manager or regulated financial service until the relevant workflows, providers, permissions and legal arrangements actually exist.
