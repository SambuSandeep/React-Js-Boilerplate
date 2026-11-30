---
description: Lint, format, and test only the files that changed
---

# Lint and test

## Changed files only

On every code change, run these against the files you edited and report the
result:

```bash
pnpm exec eslint <files>
pnpm exec prettier --check <files>
pnpm exec jest <test-file>
```

Use `prettier --write` on those files if the check fails. Do not format the
whole repo.

## Broader checks

Run these only when the user asks, or when the change touches env parsing,
auth, or shared types:

```bash
pnpm exec tsc --noEmit
pnpm test
```

Do not run `pnpm build` or Playwright unless the user asks.

## Hooks

`lint-staged` and commitlint are configured as `.mjs` files and invoked with
`pnpm exec` from `.husky`. This folder must be a git repo before Husky can
install. After `git init`, run `pnpm exec husky`.
