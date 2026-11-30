# CompileFox — Infinite Re-render

The Team tasks page freezes as soon as you pick a status filter. Find out why, fix it, and prove the expected behavior with tests.

This project is intentionally broken.

## Incident

- **Expected:** Choosing Open or Done filters the list and the page stays responsive.
- **Actual:** The tab freezes, the fan spins up, and the console fills with warnings.
- **Evidence:** The browser console shows `Maximum update depth exceeded`, and the `renders:` counter in the page footer climbs without stopping.

It loads fine at first. Reproduce it before you change anything.

## Local setup

You need Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`), then click **Open**.

## Verify

```bash
npm test
```

The public behavior tests describe what the fixed page must do. The filter checks are expected to fail until you fix the incident; search and combined filtering should keep working.

## Hints

1. It works on first load. What changes when you pick a filter?
2. Read the console warning. Which component and which hook is it pointing at?
3. Look at the dependency array of the effect. Is anything in it brand new on every render?

## Project map

- `src/TaskBoard.tsx` — the page, filters and search
- `src/useVisibleTasks.ts` — decides which tasks are shown
- `src/data.ts` — six sample tasks
