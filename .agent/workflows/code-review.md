---
description: Review a change against the starter rules
---

# Code review

Read the diff, then check it against `.agent/rules/never-do.md`.

Look for:

- A new HTTP client or a bypass of `src/services/api.ts`
- Server env imported from a Client Component
- Secrets written into source or `.env.example` filled with real values
- `src/proxy.ts` matcher cleared or a protected page left outside it
- Google provider constructed with a missing id or secret
- `not-found.tsx` renamed or removed
- A new dependency or a non-pnpm lockfile
- Missing test for changed parsing, auth, or error handling
- Edits inside the Next.js-managed blocks of `AGENTS.md`

Report findings first, ordered by severity. Quote the file. Skip style nits
that Prettier already owns.
