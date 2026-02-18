<div align="center">

# ⚡ TaskCollab
### Real-Time Task Collaboration Platform
*A Trello-inspired board app built with MERN Stack + Socket.io*

</div>

---

## 🔑 Demo Credentials

| User | Email | Password |
|------|-------|----------|
| Demo User 1 | demo@example.com | demo1234 |

> Open two browser windows (normal + incognito) → same board → real-time collaboration in action.

---

## ✨ Features

- 🔐 JWT Authentication — Register, Login, persistent session
- 📋 Boards — Create, edit, delete with custom colors
- 📑 Lists — Multiple lists per board, rename inline
- ✅ Tasks — Full CRUD with title, description, priority, due date, labels
- 🖱️ Drag & Drop — Move tasks across lists (dnd-kit)
- 👥 Members — Add teammates by email, assign to tasks
- ⚡ Real-Time — All changes broadcast live via Socket.io (no refresh needed)
- 📜 Activity Log — Every action recorded per board
- 🔍 Search — Full-text task search with pagination

---

## 🛠 Tech Stack

| Layer | Technologies |
|-------|-------------|
| **Frontend** | React 18, Vite, Redux Toolkit, React Router v6, @dnd-kit, Axios, Socket.io-client |
| **Backend** | Node.js 18, Express.js, Socket.io, JWT, bcryptjs |
| **Database** | MongoDB 7, Mongoose ODM |
| **DevOps** | Docker, Docker Compose, Nginx, Jest + Supertest |

---

## 📁 Project Structure

```
task-collab/
├── backend/
│   ├── src/
│   │   ├── config/db.js           # MongoDB connection
│   │   ├── middleware/
│   │   │   ├── auth.js            # JWT protect middleware
│   │   │   └── errorHandler.js    # Global error handler
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   ├── Board.js
│   │   │   ├── List.js
│   │   │   ├── Task.js
│   │   │   └── Activity.js
│   │   ├── controllers/           # Business logic per resource
│   │   ├── routes/                # Express route definitions
│   │   ├── socket/
│   │   │   └── socketHandler.js   # Socket.io rooms + events
│   │   └── app.js
│   ├── __tests__/                 # Jest + Supertest tests
│   ├── seed.js                    # Demo data seeder
│   ├── server.js
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── api/axios.js           # Axios + JWT interceptor
    │   ├── components/
    │   │   ├── common/            # Navbar, Loader
    │   │   ├── list/ListColumn.jsx
    │   │   └── task/
    │   │       ├── TaskCard.jsx   # Draggable card
    │   │       └── TaskModal.jsx  # Edit modal
    │   ├── context/
    │   │   └── SocketContext.jsx  # Socket.io singleton
    │   ├── pages/
    │   │   ├── LoginPage.jsx
    │   │   ├── RegisterPage.jsx
    │   │   ├── HomePage.jsx       # Board listing
    │   │   └── BoardPage.jsx      # Board detail + DnD
    │   ├── store/
    │   │   ├── index.js
    │   │   └── slices/
    │   │       ├── authSlice.js
    │   │       ├── boardSlice.js
    │   │       ├── listSlice.js
    │   │       └── taskSlice.js
    │   ├── App.jsx
    │   └── main.jsx
    └── package.json
```

---

## 🚀 Quick Start (Local Setup)

### Prerequisites
- Node.js v18+ and npm v9+
- MongoDB running locally **or** a MongoDB Atlas URI
- Git

---

### Step 1 — Clone the repo
```bash
git clone https://github.com/yourusername/task-collab.git
cd task-collab
```

---

### Step 2 — Backend Setup
```bash
cd backend
npm install
cp .env.example .env
```

Edit `backend/.env`:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/taskcollab
JWT_SECRET=your_long_random_secret_here
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

Seed demo data:
```bash
npm run seed
```

Start backend:
```bash
npm run dev
# ✅ Server running on http://localhost:5000
# ✅ MongoDB connected
```

---

### Step 3 — Frontend Setup
```bash
cd ../frontend
npm install
cp .env.example .env
```

Edit `frontend/.env`:
```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

Start frontend:
```bash
npm run dev
# ✅ App running on http://localhost:5173
```

---

### Step 4 — Open the App
Go to **http://localhost:5173** and log in with the demo credentials above.

---

## 🐳 Docker Setup (One Command)

```bash
# From project root
docker-compose up --build
```

| Service | URL |
|---------|-----|
| Frontend | http://localhost |
| Backend API | http://localhost:5000/api |
| MongoDB | localhost:27017 |

```bash
docker-compose down        # stop
docker-compose down -v     # stop + wipe database
```

---

## 🔧 Environment Variables

### Backend
| Variable | Required | Description |
|----------|----------|-------------|
| `PORT` | No | Server port (default: 5000) |
| `MONGO_URI` | ✅ | MongoDB connection string |
| `JWT_SECRET` | ✅ | Secret key for signing tokens |
| `JWT_EXPIRE` | No | Token expiry (default: 7d) |
| `CLIENT_URL` | ✅ | Frontend URL for CORS |
| `NODE_ENV` | No | development / production |

### Frontend
| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_API_URL` | ✅ | Backend REST API base URL |
| `VITE_SOCKET_URL` | ✅ | Socket.io server URL |

---

## 🏗 Architecture

```
Browser (React SPA)
   │
   ├── REST API (Axios)  ──────────────────────► Express Server
   │                                                   │
   └── WebSocket (Socket.io-client) ──────────► Socket.io Server
                                                       │
                                              Broadcasts events to
                                              all users in board room
                                                       │
                                               MongoDB (Mongoose)
```

### Request Flow
```
User Action
  → Redux Thunk dispatched
    → Axios REST call to backend
      → Controller saves to MongoDB
        → Socket.io broadcasts to board room
          → All clients reload board
            → Redux state updated → React re-renders ✅
```

### Frontend Layers
| Layer | Responsibility |
|-------|---------------|
| `pages/` | Route-level containers, data fetching |
| `components/` | Pure UI components, no API calls |
| `store/slices/` | Redux state + async thunks |
| `context/SocketContext` | Singleton socket connection |
| `api/axios.js` | JWT auto-injected on every request |

### Backend Layers
| Layer | Responsibility |
|-------|---------------|
| `routes/` | URL mapping to controllers |
| `middleware/auth.js` | JWT verification on all private routes |
| `controllers/` | Request handling, DB calls, socket emit |
| `models/` | Mongoose schemas + validation |
| `socket/socketHandler.js` | Room management, auth, event emission |

---

## 🗄 Database Schema

```
Users          Boards              Lists              Tasks
─────────      ──────────          ──────────         ──────────────────
_id            _id                 _id                _id
name           title               title              title  ← text index
email ◄──┐    description         board ──────────►  description ← text index
password  │    owner ─────────────►│                  list ──────────────►
avatar    │    members[] ──────────┘                  board
          │    background                             assignees[] ──────►
          │                        Activities         labels[]
          └────────────────────── ──────────          position
                                  _id                 priority
                                  board               dueDate
                                  user ──────────►    createdBy ─────────►
                                  action
                                  entity / entityId
                                  metadata
                                  createdAt ← indexed ↓
```

### Indexes
| Collection | Index | Purpose |
|-----------|-------|---------|
| users | `{ email: 1 }` unique | Fast login lookup |
| boards | `{ owner: 1 }`, `{ members: 1 }` | User's boards query |
| lists | `{ board: 1, position: 1 }` | Ordered lists per board |
| tasks | `{ list: 1, position: 1 }` | Ordered tasks per list |
| tasks | `{ board: 1 }` | Board-scoped task queries |
| tasks | `{ title: "text", description: "text" }` | Full-text search |
| activities | `{ board: 1, createdAt: -1 }` | Activity timeline |

---

## 📡 API Reference

**Base URL:** `http://localhost:5000/api`
**Auth:** `Authorization: Bearer <token>` on all 🔒 routes

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/register` | Create account → returns token |
| POST | `/auth/login` | Sign in → returns token |
| GET | `/auth/me` 🔒 | Get current user |

### Boards
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/boards` 🔒 | List user's boards |
| POST | `/boards` 🔒 | Create board |
| GET | `/boards/:id` 🔒 | Get board + lists + tasks (nested) |
| PUT | `/boards/:id` 🔒 | Update board |
| DELETE | `/boards/:id` 🔒 | Delete board (cascades) |
| POST | `/boards/:id/members` 🔒 | Add member by email |
| GET | `/boards/:id/tasks/search` 🔒 | Search tasks `?q=&page=&limit=` |

### Lists
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/boards/:boardId/lists` 🔒 | Get all lists |
| POST | `/boards/:boardId/lists` 🔒 | Create list |
| PUT | `/lists/:id` 🔒 | Update list title |
| DELETE | `/lists/:id` 🔒 | Delete list + tasks |
| PUT | `/lists/reorder` 🔒 | Bulk reorder positions |

### Tasks
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/lists/:listId/tasks` 🔒 | Get tasks in list |
| POST | `/lists/:listId/tasks` 🔒 | Create task |
| GET | `/tasks/:id` 🔒 | Get single task |
| PUT | `/tasks/:id` 🔒 | Update task |
| DELETE | `/tasks/:id` 🔒 | Delete task |
| PUT | `/tasks/:id/move` 🔒 | Move to another list |

### Users
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/users/search?q=` 🔒 | Search users by name/email |

### Error Format
```json
{ "message": "Description of what went wrong" }
```
| Code | Meaning |
|------|---------|
| 400 | Validation error |
| 401 | Invalid or missing token |
| 403 | Not authorized for this resource |
| 404 | Not found |
| 500 | Server error |

---

## ⚡ Real-Time Sync

Socket.io **rooms** scope events to only users on the same board.

### How it works
1. User opens a board → `socket.emit('join-board', boardId)` → joins room `board:<id>`
2. User creates a task via REST API
3. Backend emits `task:created` to the room
4. All other users in the room receive the event → board reloads automatically ✅
5. User leaves page → `socket.emit('leave-board', boardId)` → disconnects

### Socket Events
| Event | Direction | Trigger |
|-------|-----------|---------|
| `join-board` | Client → Server | Board page opens |
| `leave-board` | Client → Server | Board page closes |
| `task:created` | Server → Clients | Task added |
| `task:updated` | Server → Clients | Task edited |
| `task:deleted` | Server → Clients | Task removed |
| `task:moved` | Server → Clients | Task dragged |
| `list:created` | Server → Clients | List added |
| `list:updated` | Server → Clients | List renamed |
| `list:deleted` | Server → Clients | List removed |
| `user:joined` | Server → Clients | Collaborator opened board |

---

## ⚖️ Assumptions & Trade-offs

### Assumptions
1. **Open registration** — Any user can register; no invite-only or org gating
2. **Full board refetch on mutations** — After any create/update/delete, client refetches the whole board (simpler, always consistent)
3. **Integer positions** — Tasks/lists ordered by a `position` number (simple, not concurrent-safe at scale)
4. **Single Socket.io process** — No Redis adapter (fine for single-server deployment)
5. **No email verification** — Out of scope for this assignment
6. **MongoDB text search** — Used for task search (no fuzzy matching; Elasticsearch for production)

### Trade-offs
| Choice | Why |
|--------|-----|
| REST over GraphQL | Simpler, sufficient for fixed data model |
| Socket.io over SSE | Two-way events + rooms + reconnection built-in |
| Redux Toolkit over Zustand | Better DevTools, scales well, clear async pattern |
| @dnd-kit over react-beautiful-dnd | RBD is deprecated; dnd-kit is the maintained successor |
| JWT over sessions | Stateless = easier horizontal scaling |
| Vite over CRA | 10× faster, modern toolchain |
| Full refetch over optimistic updates | Correctness first, no rollback logic needed |

---

## 📈 Scalability Notes

| Concern | Solution |
|---------|---------|
| Multiple Node.js instances | Add Socket.io Redis Adapter (`@socket.io/redis-adapter`) |
| Frequent board reads | Cache `GET /boards/:id` in Redis (30s TTL, invalidate on write) |
| Large task collections | Shard `tasks` by `board` field in MongoDB |
| Task search at scale | Replace MongoDB text search with Elasticsearch / Typesense |
| Frontend delivery | Deploy `dist/` to CDN (Cloudflare, Vercel, S3 + CloudFront) |
| SSL + reverse proxy | Nginx + Certbot on VPS |

---

## 🧪 Running Tests

```bash
cd backend
npm test              # run all tests
npm test -- --coverage  # with coverage report
```

Tests cover: auth (register/login), board CRUD, access control, task CRUD, move task, search + pagination.

---

## 🚀 Deployment Options

| Platform | Type | Steps |
|----------|------|-------|
| **Render** | Free PaaS | Deploy backend as Web Service, frontend as Static Site |
| **Railway** | PaaS | `railway up` — auto-detects Node + serves both services |
| **VPS (DigitalOcean / EC2)** | Self-hosted | `docker-compose up -d --build` + Nginx + Certbot |

---

<div align="center">

Built with MongoDB · Express · React · Node.js · Socket.io

</div>