---
description: Run Storybook for the shared UI components
---

# Storybook

Stories sit next to the component: `src/components/ui/button.stories.tsx`.

```bash
pnpm storybook
```

Open http://localhost:6006. The preview loads `src/app/globals.css`, so Tailwind
tokens match the app. The toolbar switches light and dark.

Add a story when you add a reusable UI component. Do not put product pages in
Storybook. Do not restore the generated `src/stories` sample.
