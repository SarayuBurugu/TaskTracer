# TaskTracker

A production-quality full-stack task management application built with the MERN stack.

## Tech Stack

**Frontend** — React (Vite), React Router, Axios, CSS Modules, React Icons, React Hot Toast

**Backend** — Node.js, Express, MongoDB (Mongoose), JWT Auth, bcryptjs, dotenv, cors, nodemon

## Features

- 🔐 JWT authentication (register / login / logout)
- ✅ Full CRUD for tasks
- 🎯 Priority levels (Low / Medium / High)
- 📊 Dashboard with live stats
- 🔍 Search, filter by status/priority, sort
- 📄 Task detail pages with full info
- 📱 Fully responsive design
- 🌙 Dark / light theme toggle
- ⌨️ Keyboard shortcuts (`Ctrl+N`, `Ctrl+K`)

## Project Structure

```
task-tracker/
├── client/          # React + Vite frontend
└── server/          # Express + Mongoose backend
```

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)

### Backend setup

```bash
cd server
cp .env.example .env
# Fill in your MONGO_URI and JWT_SECRET in .env
npm install
npm run dev        # runs on http://localhost:5000
```

### Frontend setup

```bash
cd client
npm install
npm run dev        # runs on http://localhost:5173
```

## Environment Variables

### `server/.env`
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/task-tracker
NODE_ENV=development
JWT_SECRET=change_this_to_a_long_random_string
JWT_EXPIRES_IN=7d
```

### `client/.env`
```
VITE_API_URL=http://localhost:5000/api
```

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | ❌ | Register |
| POST | `/api/auth/login` | ❌ | Login |
| GET | `/api/auth/me` | ✅ | Current user |
| GET | `/api/tasks` | ✅ | Get all tasks |
| GET | `/api/tasks/:id` | ✅ | Get one task |
| POST | `/api/tasks` | ✅ | Create task |
| PUT | `/api/tasks/:id` | ✅ | Update task |
| DELETE | `/api/tasks/:id` | ✅ | Delete task |
