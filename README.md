# Task Management Application

A full-stack web application for managing tasks with authentication. Users can add, view, complete, delete, and filter tasks by status.

---

## Tech Stack

| Layer     | Technology |
| --------- | ---------- |
| **Frontend** | React 18, Vite |
| **Backend**  | Node.js, Express |
| **Database** | PostgreSQL |
| **Auth**     | JWT (jsonwebtoken), bcryptjs |

---

## Features

### Core (Assignment Requirements)

- **Add task** – Title (required) and optional description
- **View tasks** – List of all tasks for the signed-in user
- **Mark complete** – Toggle task status between Pending and Completed
- **Validation** – Task title must not be empty (frontend and backend)
- **Clean UI** – Simple, readable interface
- **REST API** – POST/GET/PUT/DELETE for tasks; register/login for auth
- **Database** – PostgreSQL with `id`, `title`, `description`, `status` (Pending/Completed), `created_at`

### Bonus Features Implemented

- **Delete task** – DELETE `/api/tasks/:id` and delete button in the UI
- **Filter by status** – All / Pending / Completed in the UI; GET `/api/tasks?status=...` on the API
- **Simple authentication** – Register, login, JWT-protected task routes, logout
- **(Optional) Deployed URL** – Add your live link here after deploying (e.g. Vercel + Render)

---

## Architecture

### Backend (Layered)

- **config/** – Central config from environment (port, database URL, JWT secret).
- **repositories/** – Data access only: `userRepository`, `taskRepository` (all SQL here).
- **services/** – Business logic: `authService`, `taskService`; throw errors with `statusCode` for HTTP.
- **controllers/** – HTTP in/out; call services and pass errors to `next()`.
- **middleware/** – JWT auth, centralized error handler (JSON error responses).
- **routes/** – Thin: bind routes to controllers.
- **utils/constants.js** – Shared constants (e.g. `TASK_STATUS`, `VALID_STATUSES`).

Flow: **Route → Controller → Service → Repository → Database**.

### Frontend (Feature-Oriented)

- **api/** – HTTP client (base URL, auth headers, `request()`), `auth` and `tasks` API modules.
- **context/** – `AuthContext` (user, login, logout).
- **hooks/** – `useTasks` (list, filter, add, toggle, delete, loading, error).
- **pages/** – `LoginPage`, `DashboardPage` (compose components and hooks).
- **components/** – `AddTaskForm`, `TaskFilters`, `TaskItem`, `TaskList`.
- **styles/** – `auth.css`, `dashboard.css`.
- **utils/constants.js** – `TASK_STATUS`, `FILTER_OPTIONS`.

Flow: **Page → hooks + components → API**.

---

## API Reference

| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| POST   | `/api/auth/register` | Register (username, password) |
| POST   | `/api/auth/login`    | Login (username, password) |
| GET    | `/api/tasks`        | List tasks (optional `?status=Pending` or `?status=Completed`) |
| POST   | `/api/tasks`        | Create task (title, description) |
| PUT    | `/api/tasks/:id`    | Update task (e.g. set status to Completed) |
| DELETE | `/api/tasks/:id`    | Delete a task |

All task routes require header: `Authorization: Bearer <token>`.

---

## Database (PostgreSQL)

- **users** – `id`, `username`, `password_hash`, `created_at`
- **tasks** – `id`, `user_id` (FK to users), `title`, `description`, `status` (Pending | Completed), `created_at`

Tables are created automatically on first backend start. Optional manual schema: `backend/scripts/schema.sql`.

---

## How to Run Locally

### Prerequisites

- **Node.js** 18+
- **PostgreSQL** (local or hosted, e.g. [Neon](https://neon.tech), [Supabase](https://supabase.com))

### 1. Create the database

- **Local:** Create a DB (e.g. `createdb taskmanager` or via pgAdmin).
- **Hosted:** Create a project and copy the connection string.

Connection URL format: `postgresql://USERNAME:PASSWORD@HOST:5432/DATABASE`

### 2. Backend

```bash
cd backend
cp .env.example .env
```

Edit `.env`:

- `DATABASE_URL` – your PostgreSQL connection string
- `JWT_SECRET` – any long random string (use a strong one in production)
- `PORT` – optional (default 5000)

```bash
npm install
npm run dev
```

API: **http://localhost:5000**. Demo user (created on first run): **demo** / **demo**.

### 3. Frontend

In a new terminal:

```bash
cd frontend
npm install
npm run dev
```

App: **http://localhost:3000**. The dev server proxies `/api` to the backend.

### 4. Production (optional)

- **Backend:** `npm start` with `NODE_ENV=production`, real `DATABASE_URL` and `JWT_SECRET`.
- **Frontend:** `npm run build`; serve the `dist` folder (e.g. Vercel, Netlify). If the API is on another origin, set `VITE_API_URL` to your backend base URL.

---

## Assumptions & Limitations

- **Auth:** Simple JWT auth; no refresh tokens. Demo user is created once on first DB init.
- **Validation:** Title required; description optional. No extra server-side length limits beyond the DB.
- **CORS:** Backend allows all origins in development; restrict in production.
- **PostgreSQL:** Required; other databases would need adapter changes.

---


