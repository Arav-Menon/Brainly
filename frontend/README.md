# Brainly frontend

React + TypeScript + Vite + Tailwind CSS UI for the Brainly API.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
```

The dev server proxies `/api` to `http://localhost:5000`, so start the backend
(`node dist/index.js` from the repo root) before signing in.

To point the UI at a different API, set `VITE_API_BASE_URL` (defaults to `/api/v1`):

```bash
VITE_API_BASE_URL=https://api.example.com/api/v1 npm run build
```

## Scripts

| Script          | Description                     |
| --------------- | ------------------------------- |
| `npm run dev`   | Dev server with HMR             |
| `npm run build` | Typecheck (`tsc -b`) + build    |
| `npm run lint`  | oxlint                          |
| `npm run preview` | Preview the production build  |

## Structure

```
src/
  components/   Reusable UI (buttons, fields, cards, auth layout)
  lib/api.ts    Typed fetch wrapper + token storage
  lib/auth.tsx  Auth context
  pages/        SignIn, SignUp, Dashboard
```
