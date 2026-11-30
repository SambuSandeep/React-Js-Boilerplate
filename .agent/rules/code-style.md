---
description: TypeScript, naming, and Prettier
---

# Code style

## Prettier

Match `.prettierrc`:

- Double quotes
- Semicolons
- Trailing commas: `all`
- Print width: `80`
- Tab width: `2`

Format only the files you changed:

```bash
pnpm exec prettier --write <files>
```

## TypeScript

- `strict` is on. Do not use `@ts-ignore` or `as any` to hide a real error.
- Export input and output types with `z.infer` when a Zod schema exists.
- Prefer a narrow function over a new utility module.

## Naming

- Components: PascalCase
- Functions and variables: camelCase
- Hooks: `use` prefix
- Booleans: `is` or `has` prefix
- Event handlers: `handle` prefix
- Route files keep Next.js names: `page.tsx`, `layout.tsx`, `loading.tsx`,
  `error.tsx`, `not-found.tsx`, `route.ts`

## Commands

Use pnpm. Do not add `package-lock.json` or `yarn.lock`.

```bash
pnpm exec eslint <files>
pnpm exec prettier --check <files>
pnpm exec tsc --noEmit
pnpm exec jest <test-file>
```

Run `tsc` and the full test script only when the user asks, or when a change
touches shared types, env parsing, or auth.
