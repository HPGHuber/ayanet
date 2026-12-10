# AYAHUB

**One intelligence. Every project.** A private, mobile-first AI workspace for the AYA ecosystem.

## Product decisions
- Access: private founder workspace.
- License: AGPL-3.0-or-later (open source).
- Domain target: https://hub.aya.world
- Deployment: Vercel.
- Source: this application lives in `apps/ayahub` inside the `HPGHuber/ayanet` monorepo. The existing Partner Engine at the repository root remains separate.

## Current Genesis scope
- Responsive web dashboard and installable PWA manifest.
- Private password gate with signed, HTTP-only session cookie.
- Server-side OpenAI and Gemini API adapters.
- Provider connection status without exposing secret values.
- Project overview for AYA, NECO, EURO+ and WODA:ONCE.
- Mobile navigation and tablet/desktop layouts.

## Environment variables
Set these in the AYAHUB Vercel project. Never add real values to Git or browser-visible variables.

| Variable | Required | Purpose |
|---|---:|---|
| `AYAHUB_ACCESS_PASSWORD` | Yes | Private founder access phrase |
| `AYAHUB_SESSION_SECRET` | Yes | HMAC signing secret; use a random 32+ byte value |
| `GEMINI_API_KEY` | Optional | Google AI Studio key |
| `GEMINI_MODEL` | Optional | Defaults to `gemini-2.5-flash` |
| `OPENAI_API_KEY` | Optional | OpenAI API key |
| `OPENAI_MODEL` | Optional | Defaults to `gpt-4.1-mini` |

The application fails closed until both private-access variables are configured. API keys are read only by server routes and never returned to the browser.

## Local development
```bash
cp .env.example .env.local
npm install
npm run dev
```
The app runs on http://localhost:3000.

## Deploy
Configure the Vercel project root directory as `apps/ayahub`, framework Next.js, and set the environment variables above. Connect the custom domain `hub.aya.world` after DNS ownership is verified.

## Roadmap
1. Genesis: private PWA, login, provider chat, project dashboard.
2. Connectors: GitHub OAuth, Vercel project context and Google Antigravity remote-agent bridge.
3. Orchestration: task routing, approvals, audit trail and agent run history.
4. Knowledge: project-scoped retrieval and persistent memory with explicit source provenance.

## License
AGPL-3.0-or-later. See https://www.gnu.org/licenses/agpl-3.0.html for the complete license text.
