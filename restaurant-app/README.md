# What's Fare Fair — Restaurant MERN Stack Application

A full-stack **MERN (MongoDB, Express.js, React.js, Node.js)** restaurant web application featuring JWT authentication, bcrypt password hashing, menu search & filtering, shopping cart, multi-item and quick-order checkout, order history, table reservations, contact message storage, user profile management, and an Admin Dashboard.

---

## Tech Stack

- **Frontend:** React 18, React Router v6, Axios, Vite 5, Custom CSS
- **Backend:** Node.js, Express.js, Mongoose, JWT (`jsonwebtoken`), `bcryptjs`, `dotenv`, `cors`
- **Database:** MongoDB (Local / Docker / MongoDB Atlas)
- **Containerization & Deployment:** Docker, Docker Compose, Nginx, Render (`render.yaml`)

---

## Project Structure

```text
restaurant-app/
├── backend/
│   ├── config/db.js              # MongoDB connection (Atlas & local)
│   ├── controllers/              # Route handlers (auth, menu, order, reservation, contact, admin)
│   ├── middleware/               # JWT protect, admin role guard, error handler
│   ├── models/                   # User, MenuItem, Order, Reservation, ContactMessage, Customer
│   ├── routes/                   # Modular Express routers (/api/*)
│   ├── Dockerfile
│   ├── .env.example
│   ├── seed.js                   # Initial 24 menu items + default admin account
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── api/client.js         # Axios instance with JWT interceptor
│   │   ├── context/              # AuthContext & CartContext
│   │   ├── components/           # Home, Menu, Cart, OrderForm, Orders, Reservations, Contact, Auth, Profile, AdminDashboard
│   │   └── data/menu.js          # Built-in fallback menu & SVG helpers
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── .env.example
│   └── vite.config.js
├── database/
│   └── restaurantDB.mongosh.js
├── API_DOCUMENTATION.md
├── docker-compose.yml
└── render.yaml
```

---

## Live Cloud Deployment (Render + MongoDB Atlas)

- **Live Frontend App:** https://whats-fare-fair-web.onrender.com
- **Live Backend API:** https://restaurant-app-wrr2.onrender.com
- **Backend Health Check:** https://restaurant-app-wrr2.onrender.com/api/health
- **Database:** MongoDB Atlas (`restaurant` database)

---

## Quick Start (Docker Desktop)

Make sure **Docker Desktop** is running, then run from `restaurant-app/`:

```bash
docker compose up -d --build
```

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000/api/health
- **MongoDB:** `mongodb://localhost:27017/restaurant`

To stop containers:
```bash
docker compose down
```

---

## Local Development (Without Full Docker Stack)

### 1. Start MongoDB
Either use MongoDB locally or start only the MongoDB container:
```bash
docker compose up -d mongo
```

### 2. Start Backend (`http://localhost:5000`)
```bash
cd backend
cp .env.example .env
npm install
npm start
```

### 3. Start Frontend (`http://localhost:5173`)
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

---

## Default Admin Credentials (Development Seed)

On first startup, the backend seeds 24 dishes and a default admin account (configurable via `.env`):
- **Email:** `admin@whatsfarefair.com`
- **Password:** `Admin@123`

> Change `ADMIN_PASSWORD` and `JWT_SECRET` in production `.env` before deploying.

---

## MongoDB Atlas & Render Deployment

1. Create a free MongoDB Atlas cluster, add a database user, allow network access, and copy the SRV connection string targeting database `restaurant`.
2. Push this repository to GitHub (`.env` files are ignored via `.gitignore`).
3. In Render, deploy using `render.yaml` or create:
   - **Web Service** (`rootDir: restaurant-app/backend`, build: `npm install`, start: `npm start`) with `MONGODB_URI`, `JWT_SECRET`, `CORS_ORIGIN`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`.
   - **Static Site** (`rootDir: restaurant-app/frontend`, build: `npm install && npm run build`, publish: `dist`, rewrite `/*` -> `/index.html`) with `VITE_API_URL`.
