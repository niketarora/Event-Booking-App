# Lucky Events (Eventora)

Full-stack event booking app: Express/MongoDB API + React (Vite) client.

## Prerequisites

- Node.js 18+
- MongoDB Atlas URI in `server/.env` (see below)

## Setup

### Server

```bash
cd server
npm install
# Copy and edit .env (PORT, MONGODB_URI, JWT_SECRET, EMAIL_USER, EMAIL_PASS)
npm run seed   # optional: load demo users/events/bookings
npm start      # http://localhost:8000
```

### Client

```bash
cd client
npm install
npm run dev    # http://localhost:5173
```

Client API base URL: `client/.env` → `VITE_API_URL=http://localhost:8000/api` (must match server `PORT`).

## Demo logins (after seed)

| Role  | Email                 | Password    |
|-------|-----------------------|-------------|
| Admin | admin@eventora.com    | password123 |
| User  | user@eventora.com     | password123 |

## API routes

- `POST /api/auth/register`, `/login`, `/verify-otp`
- `GET /api/events`, `GET /api/events/:id`
- `POST /api/events` (admin), `PUT/DELETE /api/events/:id` (admin)
- `POST /api/bookings/send-otp`, `POST /api/bookings`, `GET /api/bookings/my`, etc.
