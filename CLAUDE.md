# CLAUDE.md — Todo App Conventions

This file is the contract every contributor (human or AI) follows when working in this repo. Tickets may override these rules **for that ticket only**, and that conflict must be raised in the workpad.

## Stack

- **React 19** + **TypeScript** (`strict` + `noUncheckedIndexedAccess`)
- **Vite** for dev/build
- **Tailwind CSS v4** via `@tailwindcss/vite` — no PostCSS, no separate `tailwind.config.*`
- **Vitest** + `@testing-library/react` + `jsdom`
- **pnpm** as the only package manager (commit `pnpm-lock.yaml`)

## Forbidden

- `any`, `@ts-ignore`, `as` casts in `src/`
- Class components
- Default exports for components — **except** `src/App.tsx`
- `axios` (use `fetch` if/when networking is needed)
- CSS Modules, styled-components, inline `style={{}}` for static styling
- UI kits (MUI, antd, chakra, shadcn-bulk)
- `<div onClick>` instead of real `<button>` / form controls

## Required

- **Tailwind only** for styling. Utility-first; avoid custom CSS unless globally necessary.
- **Real semantic markup**: `<main>`, `<section>`, `<ul>`, `<li>`, `<button>`, `<label>`, etc.
- **Accessibility basics**: every interactive control has a label; assert state via ARIA, not class names.
- **Co-located tests** (`Foo.tsx` ↔ `Foo.test.tsx`) with at least one happy path and one edge case per logic file.
- `pnpm lint` and `pnpm test` must be green before opening a PR.

## File layout

```
src/
  App.tsx                       (default export — the only one)
  main.tsx                      (entry, no default export)
  index.css                     (Tailwind directives + minimal global resets only)
  types/                        (shared types, named exports)
  features/<feature>/           (UI + logic for one feature)
  test/setup.ts                 (Vitest setup)
```

## Persistence

`localStorage` until a ticket explicitly introduces a backend. No backend in this repo today.

## Testing

- Use `getByRole`/`getAllByRole` and accessible name/state filters; do **not** assert against `className`.
- One happy path + at least one edge case per logic file.
- Avoid snapshot tests unless a ticket explicitly asks for them.

## Commit / PR hygiene

- Conventional-style messages (`feat:`, `chore:`, `fix:`, `test:` …).
- One PR per ticket. PR description references the ticket ID.
- Ensure `pnpm install && pnpm lint && pnpm test && pnpm build` is green locally before pushing.
