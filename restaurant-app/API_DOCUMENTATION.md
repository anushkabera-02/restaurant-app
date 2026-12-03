# API Documentation — What's Fare Fair

Base URL (Local): `http://localhost:5000/api`

Authentication uses Bearer JWT tokens in the `Authorization` header:
```http
Authorization: Bearer <your_jwt_token>
```

---

## 1. Health Check
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/api/health` | Public | Verify API server availability |

---

## 2. Authentication & User Profile (`/api/auth`)
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/api/auth/register` | Public | Register a new customer (`name`, `email`, `password`, `mobile`, `address`) |
| `POST` | `/api/auth/login` | Public | Authenticate user (`email`, `password`) and return JWT + user |
| `GET` | `/api/auth/me` | JWT | Retrieve authenticated user's profile |
| `PUT` | `/api/auth/profile` | JWT | Update `name`, `mobile`, `address`, or change password |

---

## 3. Food Menu (`/api/menu`)
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/api/menu` | Public | List dishes; supports `?search=`, `?category=`, `?veg=true|false` |
| `POST` | `/api/menu` | Admin | Add a new dish (`name`, `price`, `category`, `description`, `veg`, `image`) |
| `PUT` | `/api/menu/:id` | Admin | Update dish details or availability |
| `DELETE` | `/api/menu/:id` | Admin | Delete a menu item |

---

## 4. Orders (`/api/orders`)
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/api/orders` | Public / Optional JWT | Place multi-item cart order (`items[]`) or single-item order (`foodItem`, `quantity`) |
| `GET` | `/api/orders/my` | JWT | Get logged-in user's order history |
| `GET` | `/api/orders` | Admin | Get all orders (supports `?status=`) |
| `PUT` | `/api/orders/:id` | Admin | Update order status (`Pending`, `Preparing`, `Out for Delivery`, `Delivered`, `Cancelled`) |
| `DELETE` | `/api/orders/:id` | Admin | Delete an order |

---

## 5. Table Reservations (`/api/reservations`)
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/api/reservations` | Public / Optional JWT | Create a table booking (`name`, `email`, `mobile`, `date`, `timeSlot`, `guests`, `specialRequest`) |
| `GET` | `/api/reservations/my` | JWT | List logged-in user's reservations |
| `GET` | `/api/reservations` | Admin | List all reservations |
| `PATCH` | `/api/reservations/:id` | Admin | Update reservation status (`Pending`, `Confirmed`, `Completed`, `Cancelled`) |
| `DELETE` | `/api/reservations/:id` | Admin | Delete a reservation |

---

## 6. Contact Messages (`/api/contact`)
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/api/contact` | Public / Optional JWT | Save contact inquiry (`name`, `email`, `subject`, `message`) |
| `GET` | `/api/contact` | Admin | View all contact messages |
| `PATCH` | `/api/contact/:id` | Admin | Mark message `Unread`, `Read`, or `Resolved` |
| `DELETE` | `/api/contact/:id` | Admin | Delete a contact message |

---

## 7. Admin Analytics (`/api/admin`)
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/api/admin/stats` | Admin | Returns `usersCount`, `menuCount`, `ordersCount`, `pendingOrdersCount`, `reservationsCount`, `pendingReservationsCount`, `unreadMessagesCount`, `totalRevenue` |
