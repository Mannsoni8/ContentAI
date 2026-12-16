# ContentAI — AI Content Generator (PERN Stack)

A full-stack PERN application for generating and managing AI-powered **Blog Posts**, **YouTube Descriptions**, and **Social Captions** using Google Gemini (`gemini-2.5-flash` via LangChain).

---

## Tech Stack

### Frontend (`client/`)
- **React 19** + **Vite**
- **Tailwind CSS v4** + **shadcn/ui** (`@base-ui/react`, `lucide-react`)
- **React Router v7**
- **Axios** (configured with `withCredentials: true`)

### Backend (`server/`)
- **Node.js** (ES Modules) + **Express 5**
- **PostgreSQL** + **Prisma 7** (`@prisma/adapter-pg`)
- **LangChain** (`@langchain/google-genai`) with `gemini-2.5-flash`
- **Authentication**: `bcrypt`, `jsonwebtoken`, `cookie-parser` (HTTP-only `accessToken` & `refreshToken` cookies)

---

## Project Structure

```text
projectPErn/
├── client/
│   ├── api.js
│   └── src/
│       ├── components/
│       │   ├── Navbar.jsx
│       │   └── ui/
│       ├── pages/
│       │   ├── Dashboard.jsx
│       │   ├── GenerateContent.jsx
│       │   ├── Login.jsx
│       │   └── Register.jsx
│       ├── App.jsx
│       └── main.jsx
└── server/
    ├── config/env.js
    ├── controllers/
    │   ├── auth.controller.js
    │   └── content.controller.js
    ├── lib/db.js
    ├── middlewares/isAuth.js
    ├── prisma/schema.prisma
    ├── routes/
    │   ├── auth.route.js
    │   └── content.route.js
    ├── utils/auth.js
    └── server.js
```

---

## Environment Variables

### `server/.env`
```env
PORT=5000
DATABASE_URL=postgresql://user:password@localhost:5432/dbname
ACCESS_TOKEN_SECRET=your_access_token_secret
REFRESH_TOKEN_SECRET=your_refresh_token_secret
CLIENT_URL=http://localhost:5173
GOOGLE_API_KEY=your_gemini_api_key
```

### `client/.env`
```env
VITE_SERVER_URL=http://localhost:5000
```

---

## Getting Started

### 1. Setup Backend
```bash
cd server
npm install
npx prisma migrate dev
npm run dev
```

### 2. Setup Frontend
```bash
cd client
npm install
npm run dev
```

> **Note (Windows):** If `npm run dev` in `client/` fails because Windows Application Control blocks `@rolldown/binding-win32-x64-msvc`, install the WASM fallback:
> ```bash
> npm i -D @rolldown/binding-wasm32-wasi
> ```

---

## API Endpoints

### Health
- `GET /health` — Server status check

### Auth (`/api/auth`)
- `POST /api/auth/signup` — Register a new user
- `POST /api/auth/login` — Log in and set auth cookies
- `GET /api/auth/logout` — Clear auth cookies and invalidate refresh token
- `GET /api/auth/get-user` — Get authenticated user *(protected)*

### Content (`/api/content`)
- `POST /api/content/generate` — Generate content (`BLOG`, `YOUTUBE_DESCRIPTION`, `SOCIAL_CAPTION`) *(protected)*
- `GET /api/content/my-content?page=1` — Fetch paginated user content (5 items/page) *(protected)*
