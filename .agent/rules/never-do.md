---
description: Hard constraints for this starter
---

# Never do these things

## Layout

- Never add a second HTTP client beside `src/services/api.ts`.
- Never import `src/lib/env/server.ts` from a Client Component.
- Never put secrets, tokens, or `.env.local` values in source.
- Never commit `.env`, `.env.local`, or credentials. `.env.example` is the
  committed template.
- Never leave `src/proxy.ts` `matcher` empty.
- Never register Google auth unless both `GOOGLE_CLIENT_ID` and
  `GOOGLE_CLIENT_SECRET` are set.
- Never rename `src/app/not-found.tsx`. Next.js only loads that filename.

## Dependencies and package manager

- Never add a dependency unless the user asks.
- Never switch this repo to npm or yarn. Do not commit `package-lock.json`.
- Never add `DATABASE_URL`, Sentry, or another integration key until that
  client exists in the repo.

## Code

- Never use `@ts-ignore` to hide a type error.
- Never leave `console.log` on a request path.
- Never change an existing exported function's behavior without saying which
  file and which callers are affected.
- Never edit the `nextjs-agent-rules` or `nextjs-agent-feedback` blocks in
  `AGENTS.md`. `next dev` rewrites them.

## Git

- Never commit, push, or amend unless the user asks.
- Never skip hooks (`--no-verify`) unless the user asks.
- Never update git config.
