---
description: Jest tests for changed code
---

# Testing

- Jest with `jsdom` is configured in `jest.config.ts`. The `@/` alias is mapped.
- Colocate tests as `*.test.ts` or `*.test.tsx` next to the source.
- A behavior change needs a test for the happy path and one edge case.
- A bug fix needs a regression test that fails without the fix.
- Test pure helpers directly (`src/lib/env`, `src/lib/errors`). Do not boot
  Next.js inside a unit test.
- Run only the test file you added:

```bash
pnpm exec jest src/lib/env/env.test.ts
```

- Do not run `pnpm test --coverage` or Playwright unless the user asks.
- Do not weaken an assertion to make a test pass. Say what failed instead.
