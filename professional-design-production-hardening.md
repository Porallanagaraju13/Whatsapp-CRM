# Professional design and production hardening

## Goal

Unify Connect CRM around one professional visual system, improve interaction motion without harming accessibility or performance, find and fix concrete build/runtime defects, and leave the application passing its production verification suite.

## Work plan

1. Establish a baseline with type checking, linting, tests, and a production build.
2. Audit the dashboard shell, global design tokens, core UI primitives, and primary product surfaces for inconsistent patterns.
3. Define one design language for color, typography, spacing, elevation, radii, navigation, cards, controls, and page headers.
4. Implement the shared shell and reusable motion primitives, including reduced-motion behavior.
5. Apply the shared patterns to the most visible product surfaces without changing business workflows.
6. Fix concrete functional and production errors revealed by the baseline and implementation.
7. Re-run typecheck, lint, tests, and production build; inspect the running app where authentication/environment permits.

## Guardrails

- Follow the bundled Next.js 16 documentation in `node_modules/next/dist/docs/`.
- Preserve existing Supabase, WhatsApp, authorization, and localization behavior.
- Do not introduce animation libraries unless the existing stack cannot support the required interactions.
- Respect `prefers-reduced-motion`, keyboard focus, semantic HTML, and responsive layouts.
- Never expose values from `.env.local`; report only missing variable names if configuration blocks validation.
