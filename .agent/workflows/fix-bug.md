---
description: Fix a bug with a small, tested change
---

# Fix a bug

## 1. Reproduce

Write down expected behavior and actual behavior from the report, the page, or
the stack trace.

## 2. Find the cause

Search `src/` for the failing path. Read the caller before editing. Check env
parsing, `src/services/api.ts`, and `src/proxy.ts` when the bug is auth, a
missing page, or a swallowed request error.

## 3. Change only the cause

Keep the diff limited to the bug. Do not rename public files Next.js depends
on (`not-found.tsx`, `error.tsx`, `proxy.ts`).

## 4. Regression test

Add a test that fails on the old behavior when the logic is a pure function
or a module that Jest can import.

## 5. Check the files you touched

Follow `.agent/workflows/lint-and-test.md`.
