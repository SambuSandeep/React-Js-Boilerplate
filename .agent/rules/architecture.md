---
description: Folder layout and where new code belongs
---

# Architecture

Next.js 16 App Router app. Package manager is pnpm. Alias `@/` maps to `src/`.

## Where code goes

| Kind | Location |
| --- | --- |
| Routes, layouts, loading, error | `src/app/` |
| Route handlers | `src/app/api/<name>/route.ts` |
| shadcn primitives | `src/components/ui/` |
| Domain schema and UI | `src/features/<domain>/` |
| Hooks | `src/hooks/` |
| Auth options | `src/lib/auth/` |
| Public env | `src/lib/env/env.ts` |
| Server env | `src/lib/env/server.ts` |
| Class names | `src/lib/utils.ts` (re-exports `cn`) |
| App-wide providers | `src/providers/` |
| HTTP client | `src/services/api.ts` |
| Client UI state | `src/stores/` |
| Auth gate | `src/proxy.ts` |

## Boundaries

- Public pages stay under `src/app/` outside `dashboard`.
- `/dashboard` is the authenticated area. `src/proxy.ts` matches `/dashboard`
  and `/dashboard/:path*`.
- Server secrets stay in `src/lib/env/server.ts`. Client code imports
  `src/lib/env/env.ts` only.
- One HTTP client: `src/services/api.ts`. New reads go through TanStack Query
  in `src/hooks/`.
- Do not add a second app root, `pages/` router, or parallel `client/` tree.

## Imports

External packages, then `@/`, then relative imports. Prefer `@/` over deep
relative paths.
