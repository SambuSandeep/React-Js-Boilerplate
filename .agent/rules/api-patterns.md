---
description: Route handlers, the axios client, and TanStack Query
---

# API patterns

## Route handlers

- Colocate handlers in `src/app/api/<name>/route.ts`.
- Return `NextResponse.json`.
- Keep `src/app/api/health/route.ts` cheap and free of secrets.
- Auth routes stay at `src/app/api/auth/[...nextauth]/route.ts` and use
  `authOptions` from `src/lib/auth`.

## Client requests

- Use `src/services/api.ts`. Its `baseURL` is `env.NEXT_PUBLIC_API_URL`.
- Do not add a second axios instance or `fetch` wrapper.
- Do not swallow errors in interceptors. Callers must receive the rejection.
- Server Components that need data can call a function directly. Do not proxy
  that read through the browser client.

## TanStack Query

- The `QueryClient` is created inside `src/providers/query-provider.tsx`.
- New client reads use a hook next to `src/hooks/use-fetch-data.ts`, or a
  feature hook that calls `useQuery` with `api`.
- Query keys include every input that changes the response.

## Auth

- Session config lives in `src/lib/auth/index.ts`.
- Google is registered only when both client id and secret are set.
- Protected UI goes under `src/app/dashboard/`. Extend the proxy matcher when
  a new protected prefix is added. Do not leave `matcher` empty.
