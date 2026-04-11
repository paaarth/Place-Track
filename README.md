# ⬡ PlaceTrack — Placement Management System

A modern, full-featured placement tracker built with **React**, **Redux Toolkit**, **React Router v6**, and **Axios**. Designed for colleges to manage student placement records, companies, job roles, and user accounts — with role-based access control for admins.

---

## 📸 Pages Overview

| Page | Route | Access |
|---|---|---|
| Login | `/` | Public |
| Signup | `/signup` | Public |
| Home (Dashboard) | `/home` | Authenticated |
| Students | `/home/students` | Authenticated |
| Colleges | `/home/colleges` | Authenticated |
| Job Roles | `/home/jobroles` | Authenticated |
| Companies | `/home/companies` | Authenticated |
| All Users | `/home/allusers` | **Admin only** |
| Profile | `/home/profile` | Authenticated |

---

## 🗂️ Project Structure

```
src/
├── App.jsx                  # Root component — sets up RouterProvider
├── main.jsx                 # Entry point — wraps app with Redux Provider
├── index.css                # Global design system (CSS variables, components)
│
├── routing/
│   └── Routes.jsx           # All route definitions (createBrowserRouter)
│
├── redux/
│   ├── store.js             # Redux store config
│   └── slice.js             # placementsSlice — async thunk for students API
│
├── components/
│   ├── Navbar.jsx           # Fixed top nav with active links + logout
│   ├── Loader.jsx           # Full-screen spinner
│   └── ShowStudents.jsx     # Student card grid component
│
└── pages/
    ├── Login.jsx            # Login form with validation
    ├── Signup.jsx           # Signup form with role selection
    ├── Home.jsx             # Layout shell — renders Navbar + <Outlet>
    ├── LandingPage.jsx      # Dashboard welcome page with quick-nav cards
    ├── Students.jsx         # Student list with search, filter, pagination
    ├── Colleges.jsx         # College table fetched from API
    ├── Companies.jsx        # Company cards fetched from API
    ├── JobRoles.jsx         # Job roles table fetched from API
    ├── AllUsers.jsx         # Admin — CRUD panel for all users
    ├── Profile.jsx          # Current user profile + inline edit
    └── NotFound.jsx         # 404 fallback page
```

---

## ⚙️ Tech Stack

| Layer | Technology |
|---|---|
| UI Framework | React 18 |
| Routing | React Router DOM v6 |
| State Management | Redux Toolkit |
| HTTP Client | Axios |
| Styling | Custom CSS (CSS Variables, no UI library) |
| Mock Backend | JSON Server (localhost:8080) |
| Students API | `placementstracker-4.onrender.com` (external) |
| Font | Sora + JetBrains Mono (Google Fonts) |

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+)
- npm or yarn
- JSON Server (for the local users backend)

### 1. Clone and Install

```bash
git clone https://github.com/your-username/placetrack.git
cd placetrack
npm install
```

### 2. Start JSON Server (mock backend for users)

If you don't have JSON Server installed:

```bash
npm install -g json-server
```

Create a `db.json` file in the project root:

```json
{
  "users": []
}
```

Start it on port 8080:

```bash
json-server --watch db.json --port 8080
```

> JSON Server handles all user operations: login lookup, signup, PATCH for session status, and DELETE.

### 3. Start the React App

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🔑 Authentication Flow

1. **Signup** — Creates a new user via `POST /users`. Role can be `user` or `admin`.
2. **Login** — Fetches all users via the route loader (`GET /users`), matches credentials client-side, then saves the user object to `localStorage` and patches `isLoggedIn: true` on the server.
3. **Logout** — Patches `isLoggedIn: false`, removes the user from `localStorage`, and redirects to `/`.
4. **Admin check** — The `Navbar` and `AllUsers` page both read `role` from `localStorage` to conditionally show admin-only UI.

> ⚠️ This is a learning/demo project. In production, authentication should be handled server-side with JWT or session tokens — never rely on localStorage for security decisions.

---

## 👮 Role-Based Access

### `user` role
- Can view all pages except **All Users**
- Can edit their own profile

### `admin` role
- Access to everything the `user` role has
- **All Users page** visible in the Navbar
- Can **edit** any other user's username, password, and role
- Can **delete** any user (except themselves — self is protected)
- Can **toggle session status** (force logout / mark online)

The admin cannot edit or delete themselves to prevent accidental lockout.

---

## 🧩 Key Components Explained

### `Students.jsx`
- Dispatches `getStudents` Redux thunk on mount to fetch from the external API
- Supports live **search** (by name, skill, or student ID)
- Supports **status filter** (Placed / Not Placed)
- Supports **department filter** (auto-populated from data)
- **Pagination** — 9 students per page

### `AllUsers.jsx` (Admin)
- Fetches all users from JSON Server
- **Edit Modal** — update username, password, role via `PATCH /users/:id`
- **Delete Confirmation Dialog** — permanently removes user via `DELETE /users/:id`
- **Session Toggle** — force logout / mark online via `PATCH /users/:id`
- **Toast notifications** — success / warning / error feedback after each action
- Self-protection: the logged-in admin's own row shows "Protected" and disables edit/delete buttons

### `Redux Slice (slice.js)`
- Uses `createAsyncThunk` for the students API call
- Handles `pending`, `fulfilled`, and `rejected` states
- Stores students in `state.data.students`
- `isLoading` flag used by `Students.jsx` to show/hide the loader

### `Routes.jsx`
- Uses `createBrowserRouter` with loader for the Login route (pre-fetches users before component renders)
- `Home` is lazy-loaded using `React.lazy()`
- Catch-all `/*` renders `NotFound`

---

## 🌐 API Reference

### JSON Server (Local — `http://localhost:8080`)

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/users` | Fetch all users |
| `POST` | `/users` | Create new user |
| `PATCH` | `/users/:id` | Update user fields |
| `DELETE` | `/users/:id` | Delete a user |

### External Students API (`https://placementstracker-4.onrender.com`)

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/students` | All student records |
| `GET` | `/api/colleges` | All colleges |
| `GET` | `/api/companies` | All companies |
| `GET` | `/api/job-roles` | All job roles |

---

## 🎨 Design System

All styles use **CSS custom properties** defined in `index.css`. No third-party UI library is used.

### Color Palette

| Variable | Value | Usage |
|---|---|---|
| `--bg-base` | `#0a0e1a` | Page background |
| `--bg-surface` | `#111827` | Modal / form backgrounds |
| `--bg-card` | `#1a2236` | Cards, table rows |
| `--accent` | `#3b82f6` | Links, active states, primary actions |
| `--success` | `#10b981` | Placed status, online |
| `--warning` | `#f59e0b` | Unplaced status, warnings |
| `--danger` | `#ef4444` | Delete actions, error messages |

### Reusable CSS Classes

```
.page-wrapper      — Adds top padding for fixed navbar
.container         — Max-width centered layout block
.card              — Hoverable dark card
.stats-grid        — Auto-fill stat card grid
.filter-bar        — Search + filter controls row
.table-wrapper     — Scrollable bordered table container
.chip              — Inline badge (.chip-blue, .chip-green, .chip-red, .chip-yellow)
.skill-tag         — Monospace skill pill
.status-badge      — Placed/Not Placed badge
.btn               — Base button (.btn-primary, .btn-ghost, .btn-danger)
.form-input        — Styled text input
.form-select       — Styled select dropdown
.modal-overlay     — Full-screen modal backdrop
.modal-box         — Modal card container
.toast             — Popup notification (.toast-success, .toast-warning, .toast-error)
.loader-spinner    — CSS-only rotating spinner
.empty-state       — Centered empty content block
```

---

## 📦 Dependencies

```json
{
  "react": "^18.x",
  "react-dom": "^18.x",
  "react-router-dom": "^6.x",
  "@reduxjs/toolkit": "^2.x",
  "react-redux": "^9.x",
  "axios": "^1.x"
}
```

Dev dependency:
```json
{
  "json-server": "^0.17.x"
}
```

---

## 🛠️ Possible Improvements

- Add protected route guards (redirect unauthenticated users away from `/home/*`)
- Implement JWT-based authentication with a real backend (Java + Spring Boot + Hibernate)
- Add student CRUD operations for admin users
- Add pagination to Colleges, Companies, and Job Roles pages
- Add a dark/light mode toggle
- Add form validation library (e.g., React Hook Form + Zod)
- Write unit tests with Jest + React Testing Library

---

## 👨‍💻 Author

Built as a full-stack learning project using React on the frontend and JSON Server as a lightweight mock backend.

---

## 📄 License

MIT — free to use and modify for learning purposes.
