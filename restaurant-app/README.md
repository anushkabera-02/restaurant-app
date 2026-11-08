# What's Fare Fair - Restaurant MERN Application

## 1. Start MongoDB (Docker)
    docker compose up -d
    docker exec -i restaurant-mongo mongosh < database/restaurantDB.mongosh.js

## 2. Backend (http://localhost:5000)
    cd backend && npm install && npm start

## 3. Frontend (http://localhost:5173)
    cd frontend && npm install && npm run dev

The menu is seeded automatically on first backend start. The frontend falls back
to a built-in 24-dish menu if the backend is offline.

## Food photos (optional)
17 dishes use photo links from your recipe pages. Other dishes, or dishes whose link fails, show a drawn picture. To use your own photo, add a JPG to `frontend/public/images/` (see the README.txt there) and remove that dish's `image` link.

## Prices
Prices are in Indian rupees. The backend refreshes the menu items on every start, so changed prices in `backend/seed.js` are applied automatically (dishes not listed in the file are removed).
