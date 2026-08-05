# AI Chatbot

AI Chatbot is a full-stack conversational application that combines a React/Vite frontend with an Express/TypeScript backend and Google Gemini AI integration. It supports secure authentication, persistent chat history, Markdown-enabled responses, and a polished dark-themed interface.

## Project summary

AI Chatbot lets users sign up, log in, and interact with an AI assistant in real time. Every conversation is saved in MongoDB, and users can retrieve or delete past chats while keeping their session secure with HTTP-only cookies.

## Features

- Account signup, login, logout, and signed HTTP-only JWT cookies
- Gemini-powered conversations
- Persistent chat history stored in MongoDB
- Markdown, GitHub-flavoured Markdown, and syntax-highlighted code responses
- Responsive dark interface for desktop and mobile
- Delete-conversation confirmation and user-friendly loading/error messages

## Tech stack

| Layer          | Technologies                                |
| -------------- | ------------------------------------------- |
| Frontend       | React, TypeScript, Vite, Material UI, Axios |
| Backend        | Node.js, Express, TypeScript, Mongoose      |
| Database       | MongoDB / MongoDB Atlas                     |
| AI             | Google Gemini API (`@google/genai`)         |
| Authentication | JWT, signed HTTP-only cookies, bcrypt       |

## Project structure

```text
AI Chatbot/
├── frontend/  # React + Vite client
├── backend/   # Express API and Gemini integration
└── README.md
```

## Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/doondi-vinayendra/AI-Chatbot.git
   cd AI-Chatbot
   ```

2. Install backend dependencies:

   ```bash
   cd backend
   npm install
   ```

3. Install frontend dependencies:

   ```bash
   cd ../frontend
   npm install
   ```

4. Create the required `.env` files and start the backend and frontend servers.

## Requirements

- Node.js 18 or later
- A MongoDB database (MongoDB Atlas works well)
- A Google Gemini API key from Google AI Studio

## Environment variables

### Backend

Create `backend/.env` with:

```env
PORT=5000
NODE_ENV=development
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=a_long_random_secret
COOKIE_SECRET=a_different_long_random_secret
GEMINI_API_KEY=your_gemini_api_key
FRONTEND_URL=http://localhost:5173
```

### Frontend

Create `frontend/.env` with:

```env
VITE_API_BASE_URL=http://localhost:5000/api/v1
```

## Run locally

1. Install dependencies in both applications:

   ```bash
   cd backend
   npm install
   cd ../frontend
   npm install
   ```

2. Create `backend/.env` from `backend/.env.example` and enter real values:

   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URL=your_mongodb_connection_string
   JWT_SECRET=a_long_random_secret
   COOKIE_SECRET=a_different_long_random_secret
   GEMINI_API_KEY=your_gemini_api_key
   FRONTEND_URL=http://localhost:5173
   ```

3. Create `frontend/.env` from `frontend/.env.example`:

   ```env
   VITE_API_BASE_URL=http://localhost:5000/api/v1
   ```

4. Start the backend in one terminal:

   ```bash
   cd backend
   npm run dev
   ```

5. Start the frontend in another terminal:

   ```bash
   cd frontend
   npm run dev
   ```

Open `http://localhost:5173` in your browser.

## Deploy for free

You can deploy the frontend to Vercel or Netlify and the backend to Render. Use MongoDB Atlas for the database.

### Backend (Render)

- Root directory: `backend`
- Build command: `npm run build`
- Start command: `npm start`
- Set these environment variables: `NODE_ENV=production`, `MONGODB_URL`, `JWT_SECRET`, `COOKIE_SECRET`, `GEMINI_API_KEY`, and `FRONTEND_URL`.
- Set `FRONTEND_URL` to the final HTTPS address of your Vercel/Netlify site, without a trailing slash.

### Frontend (Vercel or Netlify)

- Root directory: `frontend`
- Build command: `npm run build`
- Publish directory: `dist`
- Set `VITE_API_BASE_URL` to `https://your-backend-domain/api/v1` before building.
- Configure an SPA rewrite so routes such as `/login`, `/signup`, and `/chat` serve `index.html`.

In production, the backend uses HTTPS-only `SameSite=None` cookies so the hosted frontend can make authenticated requests to the API. Local development uses `SameSite=Lax` cookies.

## Security notes

- Never commit `.env` files or API keys. The included `.env.example` files are safe templates only.
- Use strong, separate random values for `JWT_SECRET` and `COOKIE_SECRET`.
- Add your deployed frontend URL exactly to `FRONTEND_URL`; it controls which browser origin can make credentialed API requests.

## Scripts

| Directory  | Command         | Description                              |
| ---------- | --------------- | ---------------------------------------- |
| `frontend` | `npm run dev`   | Start the Vite development server        |
| `frontend` | `npm run build` | Type-check and create a production build |
| `frontend` | `npm run lint`  | Run ESLint                               |
| `backend`  | `npm run dev`   | Compile in watch mode and run the API    |
| `backend`  | `npm run build` | Compile TypeScript to `dist`             |
| `backend`  | `npm start`     | Run the compiled API                     |
