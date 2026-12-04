# 🎬 Movie Watchlist API

A production-style REST API for managing a personal movie watchlist. It has JWT authentication, request validation, centralized error handling, and a PostgreSQL database accessed through Prisma.

**Live API:** https://backend-course-fe01.onrender.com

> Hosted on Render's free tier, so the first request after a quiet period can take 30 to 60 seconds while the server wakes up.

---

## ✨ Features

- **User authentication:** register, login and logout with JWT, with passwords hashed using bcrypt
- **Protected routes:** the watchlist can only be used by logged-in users, via an `Authorization: Bearer <token>` header or an httpOnly `jwt` cookie
- **Watchlist management:** add a movie with a status, rating and notes, and remove it again
- **Duplicate protection:** the same movie can't be added twice by the same user
- **Request validation:** every input is checked with Zod and cleaned (trimmed, lowercased emails) before it reaches the controllers
- **Centralized error handling:** consistent JSON errors, with friendly messages for Prisma errors (unique constraint, missing record, bad reference)
- **Graceful shutdown:** handles unhandled rejections, uncaught exceptions and `SIGTERM`

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js (ES Modules) |
| Framework | Express 5 |
| Database | PostgreSQL (hosted on Neon) |
| ORM | Prisma 6 |
| Auth | JSON Web Tokens, bcryptjs |
| Validation | Zod 4 |
| Hosting | Render |
| API testing | Requestly |

---

## 📁 Project Structure

```
Backend_Course/
├── prisma/
│   ├── schema.prisma         # Data models (User, Movie, WatchlistItem)
│   ├── migrations/           # Database migration history
│   └── seed.js               # Seeds sample movies
├── src/
│   ├── config/
│   │   └── db.js             # Prisma client + connect/disconnect helpers
│   ├── controllers/
│   │   ├── authController.js
│   │   └── watchlistController.js
│   ├── middleware/
│   │   ├── authMiddleware.js     # Verifies the JWT and sets req.user
│   │   ├── validateRequest.js    # Runs Zod schemas on req.body
│   │   └── errorMiddleware.js    # 404 handler + global error handler
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── movieRoutes.js
│   │   └── watchlistRoutes.js
│   ├── utils/
│   │   └── generateToken.js
│   ├── validators/
│   │   ├── authValidators.js
│   │   └── movieValidators.js
│   └── server.js             # App entry point
├── prisma.config.ts
├── package.json
└── README.md
```

---

## 🗃 Data Model

- **User:** `id` (uuid), `name`, `email` (unique), `password` (hashed), `createdAt`
- **Movie:** `id`, `title`, `overview`, `releaseYear`, `genres`, `runtime`, `posterUrl`, `createdBy`, `createdAt`
- **WatchlistItem:** `id`, `userId`, `movieId`, `status`, `rating`, `notes`, `createdAt`, `updatedAt`. Each user and movie pair is unique.

`status` is an enum. Allowed values: `PLANNED`, `WATCHING`, `COMPLETED`, `DROPPED`.

---

## 🔌 API Endpoints

Base URL: `https://backend-course-fe01.onrender.com`

### Auth

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/auth/register` | No | Create an account and receive a token |
| POST | `/auth/login` | No | Log in and receive a token |
| POST | `/auth/logout` | No | Clear the `jwt` cookie |

### Watchlist

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/watchlist` | Yes | Add a movie to your watchlist |
| DELETE | `/watchlist/:id` | Yes | Remove an item from your watchlist |

### Movies

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/movies` | No | Placeholder route (work in progress) |

---

## 📬 Request and Response Examples

### Register

`POST /auth/register`

```json
{
  "name": "Hardik",
  "email": "hardik@example.com",
  "password": "123456"
}
```

Response:

```json
{
  "status": "success",
  "data": {
    "user": {
      "id": "99f2f4cf-dfab-4fd2-a58a-83b0579ac403",
      "name": "Hardik",
      "email": "hardik@example.com"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### Login

`POST /auth/login`

```json
{
  "email": "hardik@example.com",
  "password": "123456"
}
```

### Add a movie to the watchlist

`POST /watchlist`

Header: `Authorization: Bearer <your-token>`

```json
{
  "movieId": "9bc8025d-5b5c-4ecc-8152-bbcaef2de983",
  "status": "PLANNED",
  "rating": 8
}
```

### Remove a movie from the watchlist

`DELETE /watchlist/:id`

Header: `Authorization: Bearer <your-token>`

### Error format

```json
{
  "status": "error",
  "message": "Route /abc not found"
}
```

A `stack` field is included only when `NODE_ENV=development`.

---

## ✅ Validation Rules

| Field | Rule |
|---|---|
| `name` | At least 2 characters, trimmed |
| `email` | Valid email, trimmed and lowercased |
| `password` | At least 6 characters |

Invalid requests get a `400` response with a message describing what went wrong.

---

## 🚀 Run Locally

### Prerequisites

- Node.js 18 or newer
- A PostgreSQL database (a free [Neon](https://neon.tech) database works well)

### Setup

```bash
# 1. Clone the repository
git clone https://github.com/Hardik8369/Backend_Course.git
cd Backend_Course

# 2. Install dependencies (also generates the Prisma client)
npm install

# 3. Create your .env file (see below)

# 4. Apply the database migrations
npx prisma migrate deploy

# 5. (Optional) Seed sample movies
npm run seed:movies

# 6. Start the dev server
npm run dev
```

The server runs on `http://localhost:5001` by default.

### Environment Variables

Create a `.env` file in the project root:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST/DBNAME?sslmode=require"
JWT_SECRET="a-long-random-secret"
NODE_ENV="development"
PORT=5001
```

Never commit `.env`. It is already listed in `.gitignore`.

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the server with nodemon (auto-restart) |
| `npm start` | Start the server (used in production) |
| `npm run seed:movies` | Seed sample movies into the database |
| `npx prisma studio` | Browse the database in your browser |

---

## ☁️ Deployment

The API is deployed on **Render**, with the database on **Neon**.

- **Build command:** `npm install && npx prisma migrate deploy`
- **Start command:** `npm start`
- **Environment variables:** `DATABASE_URL`, `JWT_SECRET`, `NODE_ENV=production`

Render redeploys automatically on every push to `main`.

---

## 🧭 Roadmap

- [ ] Full movie CRUD (create, update, delete) with the Zod movie validators
- [ ] Update watchlist items (status, rating, notes)
- [ ] List a user's watchlist
- [ ] Rate limiting
- [ ] Automated tests

---

## 📚 What I Learned

- Designing a layered Express app (routes → middleware → controllers)
- Modelling relational data and running migrations with Prisma
- Stateless authentication with JWT and password hashing
- Validating and sanitizing input with Zod
- Handling errors in one place and mapping database errors to clean responses
- Deploying a Node.js API with a managed Postgres database

---

## 👤 Author

**Hardik K M**
GitHub: [@Hardik8369](https://github.com/Hardik8369)