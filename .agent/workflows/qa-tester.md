---
description: Check a changed page for behavior, empty states, and copy
---

# QA pass

Exercise the changed path the way a user would.

## Routes that share state

- `/` links to sign-in and the dashboard
- `/login` explains that Google is off until both client env vars are set
- `/dashboard` redirects to `/login` when there is no session
- An unknown URL renders `src/app/not-found.tsx`
- `/api/health` returns status `healthy`

## Look for

- A control that does nothing
- Copy that names an env var the README does not list
- A toast or theme provider mounted a second time
- Layout that loses the page title or the home links

Report what you opened and what failed. A screenshot of a static page is not
the whole check.
