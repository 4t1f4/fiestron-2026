# FIESTRON '26

### DEJA VU — You've Been Here Before

The official web platform for **FIESTRON 2026**, the annual technical festival of the Department of Computer Science, Kishinchand Chellaram (K.C.) College, Mumbai.

Built around the concept of *DEJA VU*, the platform brings together event discovery, schedules, registrations, festival information and an AI-powered chatbot through an interactive digital experience.

**Festival Dates:** 15–16 December 2026

**Live Website:** https://www.fiestron.in

---

## Overview

FIESTRON '26 is a full-fledged festival website designed to provide participants with a centralised platform to explore events, access schedules, discover sponsors and get information about the festival.

The website combines interactive visual experiences with practical functionality, creating an engaging experience while keeping important festival information easily accessible.

The project consists of two independently deployed applications:

- **Frontend:** React and TypeScript-based website.
- **Backend:** Next.js API powering the AI chatbot.

---

## Features

### Interactive Website

- **Immersive Intro:** WebGL-powered tunnel animation introducing the DEJA VU concept.
- **Home Page:** Dedicated sections for festival introduction, events, timeline, sponsors and FAQs.
- **Event Discovery:** Interactive event cards displaying registration fees, prize pools, dates, venues and team sizes.
- **Event Detail Pages:** Individual pages containing event descriptions, rounds, rules and registration information.
- **Interactive Timeline:** Festival schedule with date and category-based filtering.
- **Council Page:** Information about the people involved in organising the festival.
- **CL Registration:** Dedicated registration portal for Contingent Leaders.
- **Registration Modal:** Centralised access to festival event registrations.
- **Festival Brochure:** Downloadable festival brochure.
- **Announcements:** Dynamic announcement bar for important updates.
- **Contact Page:** Dedicated page for visitor queries and messages.
- **Responsive Design:** Optimised layouts for desktop, tablet and mobile devices.

### AI Chatbot

- Integrated AI-powered festival assistant.
- Answers queries about events, schedules, venues and festival information.
- Uses a predefined knowledge base to maintain information accuracy.
- Supports conversational context through chat history.
- Directs visitors to relevant website sections for detailed information.

---

## Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite |
| Routing | React Router |
| Styling | Tailwind CSS, Custom CSS |
| Animations | Framer Motion, GSAP |
| 3D Graphics | Three.js, React Three Fiber, GLSL Shaders |
| Icons | Lucide React |
| Chatbot Backend | Next.js, TypeScript |
| AI Integration | Google Gemini, Firebase Genkit |
| Validation | Zod |
| Deployment | Vercel |

---

## Project Structure

```text
fiestron-2026/
│
├── backend/
│   ├── src/
│   │   ├── ai/
│   │   │   ├── chatbot-flow.ts
│   │   │   ├── genkit.ts
│   │   │   └── knowledge-base.ts
│   │   │
│   │   ├── middleware.ts
│   │   └── app/
│   │       └── api/
│   │           └── chat/
│   │               └── route.ts
│   │
│   └── package.json
│
└── frontend/
    ├── public/
    ├── src/
    │   ├── assets/
    │   ├── components/
    │   ├── pages/
    │   ├── sections/
    │   ├── App.tsx
    │   └── main.tsx
    │
    ├── vercel.json
    └── package.json
```

---

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js 20.19 or newer
- npm
- Git
- Google Gemini API Key (required for the chatbot backend)

### 1. Clone the Repository

```bash
git clone https://github.com/4t1f4/fiestron-2026.git

cd fiestron-2026
```

### 2. Set Up the Frontend

```bash
cd frontend

npm install

npm run dev
```

The frontend will be available at:

```text
http://localhost:5173
```

### 3. Set Up the Backend

Open a separate terminal:

```bash
cd backend

npm install
```

Create a `.env.local` file inside the `backend/` directory:

```env
GEMINI_API_KEY=your_api_key_here
```

Start the backend:

```bash
npm run dev
```

The chatbot API will be available at:

```text
http://localhost:3000/api/chat
```

### 4. Connect Frontend and Backend

Create a `.env.local` file inside the `frontend/` directory:

```env
VITE_CHATBOT_API_URL=http://localhost:3000/api/chat
```

Restart the frontend development server after adding environment variables.

### 5. Build for Production

Inside the frontend directory:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

---

## Environment Variables

### Frontend

| Variable | Description |
|---|---|
| `VITE_CHATBOT_API_URL` | URL of the deployed chatbot API endpoint |

### Backend

| Variable | Description |
|---|---|
| `GEMINI_API_KEY` | Google Gemini API key used by the chatbot |

**Important:** Never commit API keys or `.env.local` files to the repository.

---

## Deployment

The frontend and backend are deployed independently using Vercel.

### Frontend Deployment

- Framework: Vite
- Root Directory: `frontend`
- Build Command: `npm run build`
- Output Directory: `dist`
- Environment Variable: `VITE_CHATBOT_API_URL`

### Backend Deployment

- Framework: Next.js
- Root Directory: `backend`
- Environment Variable: `GEMINI_API_KEY`

The frontend is connected to the custom domain:

**https://www.fiestron.in**

Both applications are maintained within the same GitHub repository but deployed as separate Vercel projects.

---

## Performance & Optimisation

The website incorporates several performance considerations to maintain a smooth browsing experience:

- Optimised rendering for WebGL backgrounds.
- Pausing background effects when they are outside the viewport.
- Reduced animation workloads where possible.
- GPU-friendly CSS animations using transforms and opacity.
- Optimised image assets for faster loading.
- Responsive layouts across different screen sizes.

---

## Developer

**Atifa Sajida**

Web Development — FIESTRON '26

Responsible for developing the festival's web platform, implementing interactive website experiences, integrating the AI chatbot and managing the frontend deployment.

---

## Credits

Developed for **FIESTRON 2026**, Department of Computer Science, K.C. College, Mumbai.

With contributions and support from the FIESTRON organising team.

**15–16 December 2026 | DEJA VU — You've Been Here Before**