---
description: Restructure code without changing behavior
---

# Refactor

1. State the behavior that must stay the same.
2. Move or rename code inside the existing `src/` layout. Do not create a
   parallel tree.
3. Update imports to `@/`.
4. Keep the public route names Next.js requires (`page.tsx`, `not-found.tsx`,
   `route.ts`, `proxy.ts`).
5. Run the existing tests for the moved module, then
   `.agent/workflows/lint-and-test.md`.

If a test would need to change its expected behavior, stop. That is not a
refactor.
