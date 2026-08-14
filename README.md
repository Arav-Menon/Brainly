# Brainly

Save the links worth remembering and find them again in seconds.

## Layout

| Path        | What it is                                          |
| ----------- | --------------------------------------------------- |
| `src/`      | Express + Mongoose API (TypeScript), served on :5000 |
| `frontend/` | React + Vite + Tailwind UI, served on :5173          |

## Run locally

Backend:

```bash
npm install
npx tsc -b && node dist/index.js
```

Frontend (in another terminal):

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173 — the dev server proxies `/api` to the backend on
port 5000. See `frontend/README.md` for more.

## API

| Method | Endpoint                            | Auth |
| ------ | ----------------------------------- | ---- |
| POST   | `/api/v1/user/signup`               | no   |
| POST   | `/api/v1/user/signin`               | no   |
| GET    | `/api/v1/content/content`           | yes  |
| POST   | `/api/v1/content/create-content`    | yes  |
| PUT    | `/api/v1/content/update-content`    | yes  |
| DELETE | `/api/v1/content/delete-content`    | yes  |

Authenticated requests send the JWT in the `Authorization` header.
