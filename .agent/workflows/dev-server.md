---
description: Start the Next.js dev server with pnpm
---

# Dev server

From the repo root:

```bash
pnpm install
pnpm dev
```

Copy `.env.example` to `.env.local` before using real Google credentials.
`pnpm dev` loads `.env.local`.

The app serves `http://localhost:3000`. If that port is already taken, stop
the old `next dev` process for this repo before starting another one.

Check these paths after a change to routing or auth:

- `/` public home
- `/login` public sign-in
- `/dashboard` redirects to `/login` when signed out
- `/api/health` returns `{ "status": "healthy" }`

`AGENTS.md` may gain a Next.js-managed block while `pnpm dev` is running.
Leave those blocks in place.
