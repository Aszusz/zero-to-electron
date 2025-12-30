# Repository Guidelines

## Project Structure & Module Organization

This is an Electron + React + TypeScript app.

- Main process code: `src/main/`
- Renderer (UI): `src/renderer/src/`
- Preload scripts: `src/preload/`
- Assets: `src/renderer/src/assets/`
- Feature story tests: `src/main/__tests__/` using `*.stories.test.ts`

## Build, Test, and Development Commands

- `npm run dev`: run the app in development (electron-vite dev).
- `npm run start`: preview build output (electron-vite preview).
- `npm run build`: typecheck and build app bundles.
- `npm test`: run Vitest once.
- `npm run all`: format, lint, typecheck, and test.

## Coding Style & Naming Conventions

- TypeScript across main/renderer/preload; keep code ASCII unless the file already uses Unicode.
- Formatting: Prettier (`npm run format`).
- Linting: ESLint (`npm run lint`).
- Prefer descriptive, user-facing names in feature tests.

## Testing Guidelines

- Framework: Vitest (Node environment for main-process tests).
- Feature tests are written as stories (BDD style) in `src/main/__tests__/`.
- File naming: `*.stories.test.ts`.
- Test names should be short and report-friendly (e.g., “plus increases count by 1”).
- Use `// Given`, `// When`, optional `// And`, `// Then` comments in first person, focused on user experience.
- Ensure each comment matches the block of code it describes, especially setup steps.
- For async behavior, explicitly narrate waiting and include a non-blocking interaction test.

## Commit & Pull Request Guidelines

- Commit messages follow Conventional Commits in this repo (examples from history): `feat: ...`, `refactor: ...`, `test: ...`, `chore: ...`.
- Keep commits focused and descriptive.
- PRs should include a brief summary, testing evidence (command + result), and screenshots for UI changes.
