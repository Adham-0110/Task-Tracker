# Task Tracker — MERN Stack

A full-stack Task Tracker web application built with the MERN stack (MongoDB, Express, React, Node.js).

## Features

- ✅ Create, Read, Update, Delete tasks
- 🔍 Search tasks by title or description
- 🎛 Filter by status and priority
- 📅 Sort by due date
- 📊 Dashboard statistics (total, todo, in-progress, done, overdue)
- 🔔 Toast notifications
- 🗑 Delete confirmation modal
- ⏳ Loading spinner
- 📭 Empty state
- 📱 Fully responsive

---

## Project Structure

```
Task-Tracker/
├── server/                 # Express + MongoDB backend
│   ├── config/db.js
│   ├── controllers/taskController.js
│   ├── models/Task.js
│   ├── routes/taskRoutes.js
│   ├── server.js
│   ├── .env                ← Add your MongoDB URI here
│   └── package.json
│
└── client/                 # React + Vite frontend
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── DashboardCard.jsx
    │   │   ├── TaskCard.jsx
    │   │   ├── TaskForm.jsx
    │   │   ├── SearchBar.jsx
    │   │   ├── FilterBar.jsx
    │   │   ├── DeleteModal.jsx
    │   │   ├── Loader.jsx
    │   │   └── EmptyState.jsx
    │   ├── pages/
    │   │   └── Dashboard.jsx
    │   ├── services/
    │   │   └── taskApi.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── .env
    └── package.json
```

---

## Getting Started

### 1. Set up MongoDB Atlas

1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas) and create a free cluster.
2. Create a database user and whitelist your IP.
3. Copy the connection string.

### 2. Backend Setup

```bash
cd server
npm install
```

Edit `server/.env`:
```
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/tasktracker?retryWrites=true&w=majority
```

Start the server:
```bash
npm run dev
```

Server runs at: `http://localhost:5000`

### 3. Frontend Setup

```bash
cd client
npm install
npm run dev
```

App runs at: `http://localhost:5173`

The Vite dev proxy automatically forwards `/api/*` calls to `localhost:5000`.

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks?search=&status=&priority=&sort=` | Filtered tasks |
| GET | `/api/tasks/stats` | Dashboard statistics |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

---

## Deployment

### Backend → Render

1. Push the `server/` folder to a GitHub repo (or the whole monorepo).
2. Create a new **Web Service** on [Render](https://render.com).
3. Set the root directory to `server`.
4. Set build command: `npm install`
5. Set start command: `node server.js`
6. Add environment variable: `MONGO_URI=<your Atlas URI>`

### Frontend → Vercel

1. Push the `client/` folder to GitHub.
2. Import into [Vercel](https://vercel.com).
3. Set the root directory to `client`.
4. Add environment variable: `VITE_API_URL=https://your-app.onrender.com/api/tasks`

---

## Tech Stack

| | Technology |
|---|---|
| Frontend | React 18, Vite, Tailwind CSS |
| Form handling | React Hook Form |
| HTTP client | Axios |
| Notifications | React Toastify |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas + Mongoose |
| Deployment | Vercel + Render |
