# FIESTRON '26

**DEJA VU: "You've Been Here Before"**

Official website of FIESTRON 2026, the annual technical festival of the Department of Computer Science, Kishinchand Chellaram (K.C.) College, Churchgate, Mumbai.

Live site: https://fiestron-2026.vercel.app

---

## Table of Contents

1. [Overview](#overview)
2. [Features](#features)
3. [Tech Stack](#tech-stack)
4. [Project Structure](#project-structure)
5. [Prerequisites](#prerequisites)
6. [Getting Started](#getting-started)
7. [Environment Variables](#environment-variables)
8. [Available Scripts](#available-scripts)
9. [Chatbot API](#chatbot-api)
10. [Updating Site Content](#updating-site-content)
11. [Deployment](#deployment)
12. [Troubleshooting](#troubleshooting)
13. [Performance Notes](#performance-notes)
14. [Contributing](#contributing)
15. [Credits](#credits)

---

## Overview

Tech Club was founded in 2016-2017 within the Department of Computer Science at K.C. College. Its flagship event is FIESTRON, an annual techno-cultural festival that blends technology, design, gaming and performance.

The 2026 theme, DEJA VU, explores time loops, nostalgia, alternate realities, digital glitches and the idea of revisiting the past through technology. The website follows that theme with an immersive intro, an animated interface and an AI assistant.

The festival runs on 15 and 16 December 2026.

This repository contains the complete platform:

- `frontend/` is the React and TypeScript website.
- `backend/` is a Next.js API that powers the AI chatbot.

---

## Features

**Website**

- Interactive WebGL tunnel intro that leads into the main site
- Home page with Hero, About, Events, Timeline, Sponsors and FAQ sections
- Event cards with a details pop-up (fee, prize pool, date, time, venue, team size)
- Day-by-day schedule timeline with day and category filters
- Dedicated event detail pages (for example Code Paradox)
- Council page showing leadership, faculty, core committee and department heads
- Contingent Leader (CL) registration page
- Registration modal and downloadable festival brochure
- Announcement bar shown once per visit after the intro
- Standalone contact page
- Custom cursor on desktop devices
- Responsive layout for phones, tablets and desktops

**Chatbot**

- Floating assistant available on all pages except the intro and the contact page
- Answers questions about the schedule, events, venues, people and departments
- Restricted to a fixed knowledge base, so it does not invent fees, prizes or rules
- Directs visitors to the Events and Timeline sections for full event details

---

## Tech Stack

**Frontend (`frontend/`)**

| Area | Technology |
|---|---|
| Framework and build | React, TypeScript, Vite |
| Routing | React Router (`react-router-dom`) |
| 3D and graphics | Three.js, React Three Fiber (`@react-three/fiber`), custom GLSL shaders |
| Animation | Framer Motion, GSAP with ScrollTrigger |
| Styling | Tailwind CSS, custom CSS |
| Icons | Lucide React |

**Backend (`backend/`)**

| Area | Technology |
|---|---|
| Framework | Next.js (App Router, TypeScript) |
| AI orchestration | Firebase Genkit |
| Model | Google Gemini through `@genkit-ai/google-genai` |
| Validation | Zod |
| Endpoint | `POST /api/chat` |

---

## Project Structure

```text
fiestron-2026/
├── backend/                       Next.js + Genkit chatbot API
│   ├── src/
│   │   ├── ai/
│   │   │   ├── chatbot-flow.ts    Conversation flow and system prompt
│   │   │   ├── genkit.ts          Genkit and model plugin setup
│   │   │   └── knowledge-base.ts  Festival facts used by the chatbot
│   │   └── app/
│   │       └── api/
│   │           └── chat/
│   │               └── route.ts   Chat API route handler
│   ├── next.config.ts
│   └── package.json
│
└── frontend/                      React + Vite website
    ├── public/                    Static assets, logos, team photos, brochure PDF
    ├── src/
    │   ├── assets/                Media and visual assets
    │   ├── components/            Intro, Navbar, AnnouncementBar, Chatbot,
    │   │                          CustomCursor, Footer, backgrounds and more
    │   ├── pages/                 Council, CLRegistration, Message, EventDetails
    │   ├── sections/              Hero, About, Events, Timeline, Sponsors, Faq
    │   ├── App.tsx                Route definitions and layout wrappers
    │   └── main.tsx               Application entry point
    ├── vercel.json                Single-page-app routing rules
    ├── vite.config.ts
    └── package.json
```

---

## Prerequisites

- Node.js 20.19 or newer (22 LTS recommended)
- npm (included with Node.js)
- Git
- A Google AI (Gemini) API key, only needed to run the chatbot backend

Check your versions:

```bash
node --version
npm --version
```

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/4t1f4/fiestron-2026.git
cd fiestron-2026
```

### 2. Run the frontend

```bash
cd frontend
npm install
npm run dev
```

The site is now available at http://localhost:5173 (Vite prints the exact address in the terminal).

The website works on its own. Only the chatbot needs the backend.

### 3. Run the backend (optional, for the chatbot)

Open a second terminal:

```bash
cd backend
npm install
```

Create a file named `.env.local` in `backend/` and add your API key (see [Environment Variables](#environment-variables)):

```bash
GEMINI_API_KEY=your_api_key_here
```

Then start the server:

```bash
npm run dev
```

The API is now available at http://localhost:3000/api/chat.

### 4. Connect the frontend to the backend

Create `frontend/.env.local` and point it at the running backend:

```bash
VITE_CHATBOT_API_URL=http://localhost:3000/api/chat
```

Restart the frontend dev server after changing environment variables.

### 5. Test a production build

```bash
cd frontend
npm run build
npm run preview
```

Always check performance with the production preview. The development server is noticeably slower and does not reflect what visitors experience.

---

## Environment Variables

**Backend (`backend/.env.local`)**

| Variable | Required | Description |
|---|---|---|
| `GEMINI_API_KEY` | Yes | Google AI API key used by Genkit to call Gemini |

**Frontend (`frontend/.env.local`)**

| Variable | Required | Description |
|---|---|---|
| `VITE_CHATBOT_API_URL` | For the chatbot | Full URL of the backend `/api/chat` endpoint |

Notes:

- Never commit `.env` or `.env.local` files. Confirm they are listed in `.gitignore`.
- Variables used in the browser must start with `VITE_`.
- Variable names must match what the code reads. If you rename one, update both the code and your hosting settings.

---

## Available Scripts

**Frontend**

| Command | Purpose |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create an optimised production build in `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run the linter, if configured |

**Backend**

| Command | Purpose |
|---|---|
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production build |

---

## Chatbot API

**Endpoint:** `POST /api/chat`

**Request body**

```json
{
  "message": "Which technical events are there?",
  "history": [
    { "role": "user", "content": "Hi" },
    { "role": "assistant", "content": "Hello! How can I help?" }
  ]
}
```

| Field | Type | Rules |
|---|---|---|
| `message` | string | Required, 1 to 2000 characters |
| `history` | array | Optional, up to 12 items, each with `role` (`user` or `assistant`) and `content` (up to 2000 characters) |

**Response body**

```json
{
  "answer": "There are six technical events: ..."
}
```

**Example request**

```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "What is on at 11 AM on 16 Dec?"}'
```

**How the assistant works**

- The system prompt and rules live in `backend/src/ai/chatbot-flow.ts`.
- All festival facts live in `backend/src/ai/knowledge-base.ts`.
- The assistant is told to use only that knowledge base and to point visitors to the website for fees, prizes and rules.
- After editing either file, restart the backend (or redeploy it).

---

## Updating Site Content

| What to change | File |
|---|---|
| Event cards and details pop-ups | `frontend/src/sections/Events/eventsData.ts` |
| Schedule timeline, times and venues | `frontend/src/sections/Timeline/timelineData.ts` |
| Council members, roles and descriptions | `frontend/src/pages/Council/Council.tsx` |
| Announcement bar message and buttons | `frontend/src/components/AnnouncementBar/AnnouncementBar.tsx` |
| Chatbot knowledge | `backend/src/ai/knowledge-base.ts` |
| Chatbot behaviour and rules | `backend/src/ai/chatbot-flow.ts` |
| Brochure PDF | `frontend/public/` (keep the filename in sync with the announcement bar link) |
| Team photos and logos | `frontend/public/` |

Tips:

- After changing events or the schedule, update the chatbot knowledge base so the assistant stays consistent with the website.
- Registration and rules links in the data files are placeholders until real URLs are added. Replace them before the festival.
- Keep image filenames exactly matching the paths used in the code, including capital letters.

---

## Deployment

The frontend and backend are deployed as two separate projects. The live frontend is on Vercel: https://fiestron-2026.vercel.app

### Frontend on Vercel

1. Import the repository in Vercel and create a new project.
2. Set the **Root Directory** to `frontend`.
3. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.
4. Add the environment variable `VITE_CHATBOT_API_URL` pointing to the deployed backend.
5. Deploy.

`frontend/vercel.json` contains a rewrite so that direct visits and refreshes on routes such as `/home`, `/council` and `/events/code-paradox` load the app instead of returning a 404:

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

### Backend on Vercel

1. Create a second project from the same repository.
2. Set the **Root Directory** to `backend`.
3. Framework preset: Next.js.
4. Add the environment variable `GEMINI_API_KEY`.
5. Deploy and copy the resulting URL into the frontend variable `VITE_CHATBOT_API_URL` (ending in `/api/chat`).
6. Redeploy the frontend so it picks up the new value.

### Deploying updates

Pushing to the main branch triggers a new deployment for the affected project. Changes to the chatbot knowledge base require the backend project to redeploy.

---

## Troubleshooting

**"404 NOT_FOUND" when opening or refreshing a page**
The SPA rewrite is missing. Confirm `frontend/vercel.json` exists, that it is in the project's Root Directory, and redeploy.

**The chatbot does not respond**
- Confirm the backend is running or deployed and `GEMINI_API_KEY` is set.
- Confirm `VITE_CHATBOT_API_URL` is correct and restart the frontend dev server after changing it.
- Open the browser console and network tab and check the `/api/chat` request for errors.
- If the browser blocks the request, the backend may need to allow requests from the frontend's origin (CORS).

**Images or portraits are missing on the deployed site but work locally**
Linux servers are case-sensitive, Windows is not. Match filenames in the code to the files in `public/` exactly, including capitals, spaces and extensions.

**The announcement bar does not appear**
It is shown only once per browser tab, and only after the visitor clicks Enter on the intro. To see it again, open DevTools, go to Application, then Session Storage, delete `fiestron-announcement-seen`, then go to `/` and click Enter.

**The site feels slow in development**
Test with `npm run build` and `npm run preview`. The development server includes extra checks that slow animations down.

**Environment variable changes have no effect**
Restart the dev server after editing `.env.local`. On Vercel, redeploy after changing variables.

---

## Performance Notes

The site uses WebGL, canvas animation and many animated sections, so performance was tuned deliberately:

- Large background effects render at a capped resolution and pause when off-screen.
- Heavy CSS effects such as `backdrop-filter` are avoided over animated backgrounds.
- Animations favour `transform` and `opacity`, which are cheap for the GPU to composite.
- Images should be resized and compressed before being added to `public/`. WebP is recommended for portraits.

When adding new visual effects, test them in a maximised browser window using the production preview.

---

## Contributing

1. Create a branch from `main`: `git checkout -b feature/short-description`
2. Make your changes and test them with `npm run build`.
3. Keep changes focused. Avoid unrelated reformatting.
4. Commit with a clear message and push the branch.
5. Open a pull request describing what changed and why.

Please do not commit API keys, `.env` files or large unoptimised media.

---

## Credits

Built by the Web Team — Atifa Sajida, for the Tech Club, Department of Computer Science, K.C. College, Mumbai.

- Student team: FIESTRON core committee and the Website Team
- Event dates: 15 and 16 December 2026

For queries about the festival, visit https://fiestron-2026.vercel.app.

---
