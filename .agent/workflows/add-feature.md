---
description: Add a feature using the starter's src layout
---

# Add a feature

## 1. Confirm scope

Restate the screen or endpoint and what stays unchanged. Read
`.agent/rules/architecture.md` and `.agent/rules/never-do.md`.

## 2. Place the code

| Piece | Path |
| --- | --- |
| Zod schema | `src/features/<domain>/schemas/` |
| UI for that domain | `src/features/<domain>/` or `src/app/<route>/` |
| Client read | a hook under `src/hooks/` that calls `api` |
| Route handler | `src/app/api/<name>/route.ts` |
| Authenticated page | `src/app/dashboard/` |

If the page must require a session, add its path to the `matcher` in
`src/proxy.ts`. Public pages stay outside that matcher.

## 3. Schema first

Add the Zod schema and export the inferred type before building the form or
the handler.

## 4. Wire data

- Browser calls go through `src/services/api.ts`.
- Server-only reads stay on the server. Do not import `server.ts` into a
  client file.

## 5. UI

Reuse `src/components/ui`. Import `cn` from `@/lib/utils`.

## 6. Test

Add a colocated Jest test for new parsing, error handling, or hook logic.
Run that file only. See `.agent/workflows/lint-and-test.md`.
