---
description: Add an environment variable without breaking client and server boundaries
---

# Add an environment variable

## 1. Choose the side

- A value that the browser must see uses the `NEXT_PUBLIC_` prefix and
  `parseClientEnv` in `src/lib/env/env.ts`.
- A secret uses `parseServerEnv` in `src/lib/env/server.ts` and is never
  imported from a Client Component.

## 2. Parse it

Treat blank strings as unset with `blankToUndefined`. Give a safe default only
when the app can boot without a real value. Production secrets do not get a
hardcoded fallback.

## 3. Document it

Add the key to `.env.example` with an empty or obvious placeholder. Mention it
in the Environment table in `README.md`. Do not put a real secret in either
file.

## 4. Test

Extend `src/lib/env/env.test.ts` for the default, a valid value, and one
invalid value. Run that file.
