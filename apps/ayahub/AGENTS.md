# AYAHUB agent guidance

- This is a separate Next.js application rooted at `apps/ayahub`.
- Do not modify the existing Partner Engine at the monorepo root unless explicitly requested.
- Keep provider API keys server-side; never use `NEXT_PUBLIC_*` for secrets.
- Keep private access fail-closed when auth environment variables are absent.
- Do not label GitHub, Vercel, or Antigravity as connected until an authenticated bridge exists.
- Keep mobile layouts usable at 360px width and respect safe-area insets.
- AI outbound actions must require explicit human approval.
