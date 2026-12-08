# Project memory

## Product intent & audience

- No explicit product info yet; inferred from stack only.

## Brand personality & voice

- Nothing inferred yet.

## Visual design & UX direction

- Nothing inferred yet (no design assets or styles reviewed).

## Decisions, constraints & rationale

- Stack: Vite + React with TanStack Start (Nitro); builds via `npm run build`.
- Build outputs to `.output/public` (Nitro SSR-style output), not `dist`.
- Publishing expects a `dist` directory; `build` script in `package.json` was updated to copy `.output/public` → `dist` after build (verified working, includes scripts, styles, favicon, headers file).
- Constraint: do not modify any files inside `src/` (user directive from this session).

## Open questions & assumptions

- Assumption: copy-to-`dist` approach is preferable to reconfiguring Nitro's output dir; confirm if deployment target changes.
- Whether SSR needs to be preserved in publishing, or if a fully static build would be simpler.