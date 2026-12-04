# What's Fare Fair — Restaurant MERN Stack Application

A full-stack **MERN (MongoDB, Express.js, React.js, Node.js)** restaurant web application built inside [`restaurant-app/`](./restaurant-app).

## Live Cloud Deployment (Render + MongoDB Atlas)

- **Live Frontend Website:** https://whats-fare-fair-web.onrender.com
- **Live Backend API:** https://restaurant-app-wrr2.onrender.com
- **Backend Health Check:** https://restaurant-app-wrr2.onrender.com/api/health
- **Database:** MongoDB Atlas (`restaurant` database)

## Key Features

- User registration & login with **JWT** and **bcryptjs** password hashing
- Food menu display with live **search**, **category**, and **Veg / Non-Veg** filtering
- Persistent **shopping cart**, multi-item checkout, and quick single-dish ordering
- Authenticated **order history** and **user profile** management
- **Table reservations** and **contact form** persisted in MongoDB
- Role-protected **Admin Dashboard** (Menu CRUD, Order/Reservation status updates, Contact inbox)
- Containerized with **Docker** & **Docker Compose** (`restaurant-app/docker-compose.yml`) and tested via **GitHub Actions CI** (`.github/workflows/ci.yml`)

## Documentation & Setup

- Full setup, Docker, and Render deployment guide: [`restaurant-app/README.md`](./restaurant-app/README.md)
- REST API reference: [`restaurant-app/API_DOCUMENTATION.md`](./restaurant-app/API_DOCUMENTATION.md)
