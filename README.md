# TaskFlow — Full-Stack Task & Workflow Manager (MERN Stack)

**TaskFlow** is a full-stack task management web application built with **MongoDB, Express.js, React.js, and Node.js (MERN)**.  
It solves the everyday problem of scattered to-do lists and missed deadlines by giving individuals one clean workspace with a KPI dashboard, modal task creation, list & board management, and fast search and filtering.

---

## Features & Functionality

### 1. Dashboard
- Displays 4 live summary cards calculated from MongoDB:
  - **Total Tasks**
  - **Pending Tasks** (pending + in-progress breakdown)
  - **Completed Tasks** (with completion rate)
  - **Overdue Tasks** (active tasks past their due date)
- Interactive quick-filtering by clicking any summary card and an overview table of tasks.

### 2. Add Task
- Clean modal form (`+ New Task` or `Add Task` in sidebar) with client-side and Mongoose schema validation for:
  - **Task Title** (required)
  - **Description**
  - **Due Date**
  - **Priority** (`Low`, `Medium`, `High`)
  - **Status** (`Pending`, `In Progress`, `Completed`)

### 3. Manage Tasks
- Switch seamlessly between **List View** (table) and **Board View** (3 columns: `Pending`, `In Progress`, `Completed`).
- Full task actions on every item:
  - **View Task** (opens Task Details modal)
  - **Edit Task** (update any field)
  - **Delete Task** (with confirmation dialog)
  - **Mark Task Completed** (one-click toggle that automatically records or clears `completedAt`)

### 4. Search & Filter
- **Search by Title** via the header or filter search bar.
- **Filter by Pending**, **Filter by Completed**, **In Progress**, **Overdue**, or **All Tasks**.
- **Filter by Priority** (`All`, `High`, `Medium`, `Low`) and **Sort** (`Newest`, `Due Date`, `Priority`).

---

## Technologies Used

### Backend
- **Node.js** & **Express.js** — REST API server and routing
- **MongoDB** & **Mongoose** — Document database, schema validation, and compound indexing
- **Helmet**, **CORS**, **Morgan**, **dotenv** — Security headers, CORS configuration, request logging, and environment config
- **node:test** & **Supertest** — Automated API and MongoDB integration tests

### Frontend
- **React 19** & **Vite** — Component-driven SPA with fast HMR and `/api` dev proxy
- **Tailwind CSS 4** — Responsive utility-first styling
- **Lucide React** — Clean UI icons

---

## Application Architecture

```text
React Frontend (client/src)
   │  fetch("/api/...") via Vite proxy
   ▼
Express REST API (server/src/app.js)
   ├── /api/health  ──▶ healthRoutes.js (MongoDB connection check)
   └── /api/tasks   ──▶ taskRoutes.js ──▶ validateObjectId ──▶ taskController.js
                                                                      │
                                                                      ▼
                                                            Mongoose Model (Task.js)
                                                                      │
                                                                      ▼
                                                          MongoDB (taskflow DB)
```

### Project Structure

```text
D:\MERN_Assignment\
├── package.json                     # Root convenience scripts (dev, test, seed, lint, build)
├── docs/
│   └── screenshots/                 # Application screenshots for documentation
├── server/
│   ├── .env.example                 # Sample environment variables
│   ├── package.json
│   ├── src/
│   │   ├── app.js                   # Express app setup (middleware, routes, error handlers)
│   │   ├── server.js                # Database connection + HTTP server entry point
│   │   ├── config/db.js             # Mongoose connection helper
│   │   ├── models/Task.js           # Task Mongoose schema, validation & indexes
│   │   ├── controllers/taskController.js
│   │   ├── routes/
│   │   │   ├── healthRoutes.js
│   │   │   └── taskRoutes.js
│   │   ├── middleware/
│   │   │   ├── errorHandler.js
│   │   │   └── validateObjectId.js
│   │   └── utils/
│   │       ├── asyncHandler.js
│   │       ├── httpError.js
│   │       └── seed.js              # Sample data seeder
│   └── tests/
│       └── api.test.js              # API + MongoDB integration tests
└── client/
    ├── index.html
    ├── vite.config.js               # Vite config with /api proxy to localhost:5000
    └── src/
        ├── App.jsx                  # Sidebar layout, state management & view routing
        ├── api/client.js            # Centralized fetch API client
        ├── utils/formatters.js      # Date formatting and overdue helpers
        └── components/
            ├── Sidebar.jsx
            ├── SummaryCards.jsx
            ├── SearchFilterBar.jsx
            ├── TaskList.jsx
            ├── TaskBoard.jsx
            ├── TaskFormModal.jsx
            ├── TaskDetailModal.jsx
            ├── StatusBadge.jsx
            ├── Modal.jsx
            └── ConfirmDialog.jsx
```

### REST API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Check API status and MongoDB connection readiness |
| `GET` | `/api/tasks` | List tasks (supports `status`, `priority`, `search`, `sort`) + dashboard summary metrics |
| `GET` | `/api/tasks/:id` | Fetch a single task by MongoDB ObjectId |
| `POST` | `/api/tasks` | Create a new task |
| `PATCH` | `/api/tasks/:id` | Update task fields or status (`completedAt` managed automatically) |
| `DELETE` | `/api/tasks/:id` | Delete a task |

---

## Setup & Installation Instructions

### Prerequisites
- **Node.js** (v18+ recommended) and **npm**
- **MongoDB** running locally on `mongodb://127.0.0.1:27017` (or a MongoDB Atlas connection string)

### 1. Clone the Repository
```bash
git clone https://github.com/MaheshBadiginclala/taskflow-mern.git
cd taskflow-mern
```

### 2. Configure Environment Variables
Copy the example environment file in `server/`:
```bash
cp server/.env.example server/.env
```
Default `server/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/taskflow
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

### 3. Install Dependencies
```bash
npm run install:all
```

### 4. Seed Sample Data (Optional)
```bash
npm run seed
```

---

## Instructions to Run the Application

### Run Both Frontend & Backend Together
```bash
npm run dev
```
- **Frontend (React + Vite):** `http://localhost:5173`
- **Backend API (Express):** `http://localhost:5000`
- **Health Check:** `http://localhost:5000/api/health`

### Run Backend & Frontend Separately
```bash
# Terminal 1 - Backend
npm run dev:server

# Terminal 2 - Frontend
npm run dev:client
```

### Run Automated Tests, Lint & Build
```bash
# Backend API + MongoDB integration tests (uses taskflow_test DB)
npm test

# Frontend ESLint check
npm run lint

# Frontend production bundle check
npm run build
```

---

## Screenshots

### Dashboard & List View
![TaskFlow Dashboard List View](docs/screenshots/list-view.png)

### Manage Tasks (Board View)
![TaskFlow Board View](docs/screenshots/board-view.png)

---

## Testing, Debugging & Known Limitations

### What Was Tested
- **Automated Integration Tests (`server/tests/api.test.js`)**:
  - `GET /api/health` returns `200` and confirms MongoDB connectivity.
  - Input validation rejects short titles or invalid priority enums (`400`), malformed ObjectIds (`400`), and missing task IDs (`404`).
  - Full `POST` → `GET` → `PATCH` → `DELETE` workflow verified against MongoDB (`taskflow_test`), including title search, priority/status filtering, overdue count, and automatic `completedAt` set/clear behavior.
- **End-to-End Browser Verification**:
  - Verified live UI rendering across Dashboard, Add Task modal, Manage Tasks (List & Board views), View Details, Mark Completed, Delete, and Search & Filter controls with zero console or network errors.

### Known Limitations
- **Single-Workspace Scope**: Authentication and multi-user accounts are intentionally omitted so evaluators can test all workflows immediately without sign-up friction.
- **No Drag-and-Drop on Board View**: Tasks move between Board columns via the status dropdown or Mark Completed action rather than drag-and-drop.
- **No Pagination**: All matching tasks load in one response; pagination would be added for large datasets (1,000+ tasks).

---

## AI Development Experience (Code0 VS Code Extension)

> **Tool Required:** [Code0 VS Code Extension](https://marketplace.visualstudio.com/items?itemName=frigga.code0) (`frigga.code0`)

During development and code validation in VS Code, **Code0** is used to review, explain, debug, and verify key parts of the MERN stack:

1. **Mongoose Schema & Validation Review (`server/src/models/Task.js`)**
   - *How Code0 helped:* Used Code0 to review field constraints (`pending`, `in_progress`, `completed`, priority enums) and compound indexing (`status`, `priority`, `dueDate`).
   - *Independent verification:* Verified invalid payloads return HTTP `400` in `api.test.js` rather than crashing or storing malformed documents.
   - *Outcome:* Clean schema validation with clear user-facing error messages.

2. **Controller Filtering & Error Handling (`server/src/controllers/taskController.js`, `server/src/middleware/errorHandler.js`)**
   - *How Code0 helped:* Used Code0 to inspect title search escaping (`escapeRegex`), overdue summary calculation, and `completedAt` lifecycle transitions.
   - *Independent verification:* Tested search queries containing special characters and verified `completedAt` and `overdue` counts via API integration tests.
   - *Outcome:* Safe filtering and predictable REST error payloads.

3. **React Component State & Modal Forms (`client/src/App.jsx`, `client/src/components/TaskFormModal.jsx`)**
   - *How Code0 helped:* Used Code0 to trace how React state changes trigger `fetch` calls to `/api/tasks` and refresh Dashboard KPI cards.
   - *Independent verification:* Confirmed with ESLint (`npm run lint`) and live browser testing across List View and Board View.
   - *Outcome:* Zero lint errors and consistent UI-to-database synchronization.

4. **API & MongoDB Integration Test Coverage (`server/tests/api.test.js`)**
   - *How Code0 helped:* Used Code0 to review edge cases for `400`/`404` handling and database cleanup between test cases.
   - *Independent verification:* Executed `npm test` locally against MongoDB and confirmed all 3 integration test suites pass.
   - *Outcome:* Automated verification of the entire backend API.
