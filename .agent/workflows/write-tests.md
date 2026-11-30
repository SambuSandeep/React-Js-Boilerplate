---
description: Write a colocated Jest test for starter code
---

# Write tests

## Place

Put `*.test.ts` next to the module. Follow `src/lib/env/env.test.ts`.

## Cover

- The default or happy path
- One invalid or empty input
- The error message the user will see, when there is one

## Do not

- Start `next dev` inside Jest
- Snapshot an entire page unless the user asks
- Import `src/lib/env/server.ts` into a test that is pulled into a client
  bundle. Importing it from a Jest file is fine.

## Run

```bash
pnpm exec jest <path-to-test>
```

Report the file path and whether it passed.
