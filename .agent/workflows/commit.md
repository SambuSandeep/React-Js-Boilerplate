---
description: Propose a Conventional Commit without committing unless asked
---

# Commit

Do not create a commit unless the user explicitly asks.

When they do:

1. Review `git status` and `git diff`. Do not stage `.env`, `.env.local`, or
   lockfiles other than `pnpm-lock.yaml`.
2. Use a Conventional Commits subject: `feat:`, `fix:`, `refactor:`, `test:`,
   or `docs:`.
3. Explain why, in one or two sentences.
4. Let the Husky hooks run. Do not pass `--no-verify`.

`commitlint.config.mjs` enforces the subject. A valid example:

```text
fix(auth): redirect unsigned dashboard visits to login

The proxy matcher was empty, so protected routes never required a session.
```
