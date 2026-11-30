---
description: shadcn, Tailwind 4, and theme
---

# UI styling

- Build screens from `src/components/ui`. Add a primitive with the shadcn CLI
  rather than copying one by hand.
- `components.json` points `utils` at `@/lib/utils`. That file re-exports `cn`
  from the `cn` package. New UI imports `cn` from `@/lib/utils`.
- Tailwind 4 is loaded from `src/app/globals.css`. Do not add a
  `tailwind.config.js`.
- Geist is applied by the CSS variables on `<html>` in `src/app/layout.tsx`.
  `--font-sans` maps to `--font-geist-sans`.
- Theme and toasts are already mounted in `src/providers/providers.tsx`
  (`ThemeProvider` and `Toaster`). Do not mount a second provider.
- Dark mode uses the `class` strategy from `next-themes`.
- Client components that use hooks or browser events need `"use client"`.
  Keep pages as Server Components when they only render data.
- Storybook uses `@storybook/nextjs-vite`. Stories live next to the component
  as `*.stories.tsx`. Preview loads `src/app/globals.css`, and `.storybook/main.ts`
  adds `@tailwindcss/vite` so those classes apply. Run `pnpm storybook`.
