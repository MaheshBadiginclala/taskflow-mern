# TaskFlow — Full-Stack Task & Workflow Manager (MERN Stack)

**TaskFlow** is a full-stack task management web application built with **MongoDB, Express.js, React.js, and Node.js (MERN)**.  
It solves the everyday problem of scattered to-do lists and lost deadlines by giving individuals and small teams one fast workspace to create, prioritize, categorize, filter, and track tasks from **To Do** to **In Progress** to **Completed**.

---

## Features & Functionality

- **Full CRUD Task Management**: Create, view, edit, update status, and delete tasks persisted in MongoDB.
- **List & Kanban Board Views**: Toggle between a detailed List View and a 3-column Board View (`To Do`, `In Progress`, `Completed`).
- **Real-Time Workspace Analytics**: Live summary cards (Total Tasks, To Do, In Progress, Completed, Overdue count) and an animated completion progress bar.
- **Search, Filtering & Sorting**: Search by title, description, or category; filter by status and priority; sort by newest, priority, or due date.
- **Automated Status Lifecycle**: Marking a task `completed` automatically records `completedAt`; reopening it clears `completedAt`.
- **Overdue Detection**: Automatically highlights active tasks whose due date has passed.
- **Validation & Centralized Error Handling**: Client-side form validation plus Mongoose schema validation, ObjectId validation (`400`), missing-resource checks (`404`), and centralized Express error responses.
- **Live Health Monitoring**: Header badge checks `/api/health` to confirm API responsiveness and MongoDB connectivity.

---

## Technologies Used

### Backend
- **Node.js** & **Express.js** — REST API server and routing
- **MongoDB** & **Mongoose** — Document database, schema validation, and compound indexing
- **Helmet**, **CORS**, **Morgan**, **dotenv** — Security headers, cross-origin configuration, request logging, and environment config
- **node:test** & **Supertest** — Automated API and database integration tests

### Frontend
- **React 19** & **Vite** — Component-driven SPA with fast HMR and `/api` dev proxy
- **Tailwind CSS 4** — Responsive utility-first styling
- **Lucide React** — Crisp UI icons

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
        ├── App.jsx                  # Main layout, state management, filters & view switcher
        ├── api/client.js            # Centralized fetch API client
        ├── utils/formatters.js      # Date formatting and overdue helpers
        └── components/
            ├── SummaryCards.jsx
            ├── TaskList.jsx
            ├── TaskBoard.jsx
            ├── TaskFormModal.jsx
            ├── StatusBadge.jsx
            ├── Modal.jsx
            └── ConfirmDialog.jsx
```

### REST API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Check API status and MongoDB connection readiness |
| `GET` | `/api/tasks` | List tasks (supports `status`, `priority`, `category`, `search`, `sort`) + summary metrics |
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

### List View
![TaskFlow List View](docs/screenshots/list-view.png)

### Kanban Board View
![TaskFlow Board View](docs/screenshots/board-view.png)

---

## Testing, Debugging & Known Limitations

### What Was Tested
- **Automated Integration Tests (`server/tests/api.test.js`)**:
  - `GET /api/health` returns `200` and confirms MongoDB connectivity.
  - Input validation rejects short titles or invalid priority enums (`400`), malformed ObjectIds (`400`), and missing task IDs (`404`).
  - Full `POST` → `GET` → `PATCH` → `DELETE` workflow verified against MongoDB (`taskflow_test`), including filtering and automatic `completedAt` set/clear behavior.
- **End-to-End Browser Verification**:
  - Verified live UI rendering in both List View and Board View, task creation, page reload persistence from MongoDB, status updates, and task deletion with zero console or network errors.

### Known Limitations
- **Single-Workspace Scope**: Authentication and multi-user accounts are intentionally omitted so evaluators can test all workflows immediately without sign-up friction.
- **No Drag-and-Drop on Board View**: Tasks move between Board columns via the status dropdown rather than drag-and-drop.
- **No Pagination**: All matching tasks load in one response; pagination would be added for large datasets (1,000+ tasks).

---

## AI Development Experience (Code0 VS Code Extension)

> **Tool Required:** [Code0 VS Code Extension](https://marketplace.visualstudio.com/items?itemName=frigga.code0) (`frigga.code0`)

During development and code validation in VS Code, **Code0** is used to review, explain, debug, and verify key parts of the MERN stack:

1. **Mongoose Schema & Validation Review (`server/src/models/Task.js`)**
   - *How Code0 helped:* Used Code0 to review field constraints (`minlength`, `maxlength`, `enum`) and compound indexing (`status`, `priority`, `dueDate`).
   - *Independent verification:* Verified invalid payloads return HTTP `400` in `api.test.js` rather than crashing or storing malformed documents.
   - *Outcome:* Clean schema validation with clear user-facing error messages.

2. **Controller Filtering & Error Handling (`server/src/controllers/taskController.js`, `server/src/middleware/errorHandler.js`)**
   - *How Code0 helped:* Used Code0 to explain and inspect query filtering, regex escaping (`escapeRegex`), and `completedAt` lifecycle transitions.
   - *Independent verification:* Tested search queries containing special characters and verified `completedAt` updates via API integration tests.
   - *Outcome:* Safe filtering and predictable REST error payloads.

3. **React Component State & Modal Forms (`client/src/App.jsx`, `client/src/components/TaskFormModal.jsx`)**
   - *How Code0 helped:* Used Code0 to trace how React state changes trigger `fetch` calls to `/api/tasks` and refresh summary metrics.
   - *Independent verification:* Confirmed with ESLint (`npm run lint`) and live browser testing across List View and Board View.
   - *Outcome:* Zero lint errors and consistent UI-to-database synchronization.

4. **API & MongoDB Integration Test Coverage (`server/tests/api.test.js`)**
   - *How Code0 helped:* Used Code0 to review edge cases for `400`/`404` handling and database cleanup between test cases.
   - *Independent verification:* Executed `npm test` locally against MongoDB and confirmed all 3 integration test suites pass.
   - *Outcome:* Automated verification of the entire backend API.
