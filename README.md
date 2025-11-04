Sustainable Living Education Platform

Quick start

1) Prerequisites
- Node.js 18+

2) Install dependencies

Windows PowerShell

```powershell
cd server
npm i
cd ..\client
npm i
```

3) Initialize and seed the SQLite database

```powershell
cd ..\server
npm run seed
```

4) Run the API server

```powershell
npm start
# Server at http://localhost:4000
```

5) Run the frontend

Open a new terminal:

```powershell
cd client
npm run dev
# Vite dev server at the printed URL (usually http://localhost:5173)
```

Configuration

- The frontend reads `VITE_API_URL` to reach the API. By default it uses `http://localhost:4000`.

Features

- Lessons: interactive content on renewable energy, waste reduction, lifestyle choices.
- Projects: hands‑on eco project ideas.
- Resources: curated external links.
- Progress: users add and track eco‑friendly goals.
- Admin: create content. In this demo, switch role to Admin via the navbar selector. Admin actions send `X-Role: admin` and are authorized by the API.

API overview

- GET /api/lessons
- POST /api/lessons (admin)
- GET /api/projects
- POST /api/projects (admin)
- GET /api/resources
- POST /api/resources (admin)
- GET /api/progress?user=<name>
- POST /api/progress
- PUT /api/progress/:id

Notes

- SQLite database is stored in `server/data/app.db`. Delete the file to reset; re-run `npm run seed`.


