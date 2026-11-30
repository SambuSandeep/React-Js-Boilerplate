---
description: Zod schemas and React Hook Form
---

# Forms and validation

- Define the schema in `src/features/<domain>/schemas/` with Zod 4.
- Infer the form type from the schema. Do not hand-write a parallel type.
- Use React Hook Form with `@hookform/resolvers` when a screen edits that
  schema.
- Validate env in `src/lib/env`, not inside a component.
- Public values go through `parseClientEnv`. Secrets go through
  `parseServerEnv`.
- Blank strings count as unset. Use `blankToUndefined` before parsing.
- Google credentials are both set or both empty. Do not register
  `GoogleProvider` with one side missing.
- `NEXTAUTH_SECRET` is required in production. The development fallback in
  `resolveAuthSecret` must not be used when `NODE_ENV` is `production`.
