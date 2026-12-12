# FIESTRON '26

### DEJA VU — You've Been Here Before

The official web platform for **FIESTRON 2026**, the annual technical festival of the Department of Computer Science, Kishinchand Chellaram (K.C.) College, Mumbai.

Built around the concept of *DEJA VU*, the platform brings together event discovery, schedules, multi-event registrations, festival information and an AI-powered chatbot through an interactive digital experience.

**Festival Dates:** 15–16 December 2026

**Live Website:** https://www.fiestron.in

---

## Overview

FIESTRON '26 is a full-fledged festival website designed to provide participants with a centralised platform to explore events, register across technical, non-technical and gaming/sports categories, access schedules, discover sponsors and get information about the festival.

The website combines interactive visual experiences with practical functionality, creating an engaging experience while keeping important festival information easily accessible.

The project consists of two independently deployed applications alongside serverless registration pipelines:

- **Frontend:** React and TypeScript-based website.
- **Backend:** Next.js API powering the AI chatbot.
- **Registration Pipeline:** Google Apps Script Web Apps integrated with Google Sheets and Google Drive for automated form submissions, document uploads and payment verification.

---

## Features

### Interactive Website

- **Immersive Intro:** WebGL-powered tunnel animation introducing the DEJA VU concept.
- **Home Page:** Dedicated sections for festival introduction, events, timeline, sponsors and FAQs.
- **Event Discovery:** Interactive event cards displaying registration fees, prize pools, dates, venues and team sizes.
- **Event Detail Pages:** Individual pages containing event descriptions, rounds, prize distributions, rules and direct registration links.
- **Interactive Timeline:** Festival schedule with date and category-based filtering.
- **Council Page:** Information about the people involved in organising the festival.
- **Festival Brochure:** Downloadable festival brochure.
- **Announcements:** Dynamic announcement bar for important updates.
- **Contact Page:** Dedicated page for visitor queries and messages.
- **Responsive Design:** Optimised layouts for desktop, tablet and mobile devices.

### Event & Contingent Registration System

- **Centralised Registration Modal:** Quick access to all festival event registrations and Contingent Leader (CL) sign-ups.
- **Dedicated Event Registration Portals:** Individual registration routes (`/register/<event>`) across **Technical**, **Non-Technical**, and **Gaming & Sports** events, supporting solo, duo and multi-member squad formats.
- **CL Registration Portal:** Dedicated registration workflow (`/cl-registration`) for college Contingent Leaders.
- **External Form Integration:** Direct Google Form registration support for partnered gaming tournaments (**BGMI** and **Real Cricket**).
- **Document & Payment Verification:** Client-side file validation (size and MIME type) with Base64 encoding for College ID cards, Government IDs and payment proof screenshots. UPI transaction IDs are also collected where applicable.
- **Automated Google Workspace Storage:** Google Apps Script `doPost` endpoints with `LockService` concurrency protection that log structured entries into event-specific Google Sheets and archive uploaded documents in organised Google Drive folders.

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
| Registration Backend | Google Apps Script, Google Sheets, Google Drive |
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
    │   │   ├── AnnouncementBar/
    │   │   ├── Backgrounds/
    │   │   ├── Chatbot/
    │   │   ├── CustomCursor/
    │   │   ├── EventDetailsLayout/
    │   │   ├── Footer/
    │   │   ├── Intro/
    │   │   ├── Navbar/
    │   │   ├── RegistrationModal/
    │   │   └── ScrollToTop/
    │   ├── pages/
    │   │   ├── CLRegistration/
    │   │   ├── Council/
    │   │   ├── EventDetails/
    │   │   ├── Message/
    │   │   └── Registration/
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
- Google Gemini API key (required for the chatbot backend)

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

Open a separate terminal from the repository root:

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

### 4. Connect Frontend, Backend & Registration Endpoints

Create a `.env.local` file inside the `frontend/` directory:

```env
VITE_CHATBOT_API_URL=http://localhost:3000/api/chat

# Google Apps Script Web App URLs for Event & CL Registrations
VITE_CL_REGISTRATION_API_URL=your_apps_script_web_app_url
VITE_BOX_CRICKET_REGISTRATION_API_URL=your_apps_script_web_app_url
VITE_CHESS_REGISTRATION_API_URL=your_apps_script_web_app_url
VITE_CARROM_REGISTRATION_API_URL=your_apps_script_web_app_url
VITE_TABLE_TENNIS_REGISTRATION_API_URL=your_apps_script_web_app_url
VITE_FIFA_REGISTRATION_API_URL=your_apps_script_web_app_url
VITE_TUG_OF_WAR_REGISTRATION_API_URL=your_apps_script_web_app_url
VITE_ESCAPE_THE_LOGIC_TIMELINE_REGISTRATION_API_URL=your_apps_script_web_app_url
VITE_LENSVERSE_REGISTRATION_API_URL=your_apps_script_web_app_url
VITE_AI_OR_HUMAN_REGISTRATION_API_URL=your_apps_script_web_app_url
VITE_PROMPT_HEIST_REGISTRATION_API_URL=your_apps_script_web_app_url
VITE_TECHVERSE_REGISTRATION_API_URL=your_apps_script_web_app_url
VITE_TIME_LOOP_HACKATHON_REGISTRATION_API_URL=your_apps_script_web_app_url
VITE_MEMORY_REBOOT_REGISTRATION_API_URL=your_apps_script_web_app_url
VITE_DESIGN_DISASTER_REGISTRATION_API_URL=your_apps_script_web_app_url
VITE_REWIND_THE_SCENE_REGISTRATION_API_URL=your_apps_script_web_app_url
VITE_LOOP_THE_BEAT_REGISTRATION_API_URL=your_apps_script_web_app_url
VITE_FIESTRON_GOT_LATENT_REGISTRATION_API_URL=your_apps_script_web_app_url
VITE_REALITY_EXE_REGISTRATION_API_URL=your_apps_script_web_app_url
VITE_FASHION_SHOW_REGISTRATION_API_URL=your_apps_script_web_app_url
```

Replace each placeholder with the corresponding deployed Google Apps Script Web App URL. Only configure endpoints used by the application.

Restart the frontend development server after adding or changing environment variables.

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

### Frontend (`frontend/.env.local`)

| Variable | Description |
|---|---|
| `VITE_CHATBOT_API_URL` | Chatbot API endpoint |
| `VITE_*_REGISTRATION_API_URL` | Google Apps Script Web App URLs for individual event and CL registration endpoints (23 registration endpoints in total). |

**Note:** BGMI and Real Cricket use external Google Forms and do not require registration environment variables.

### Backend (`backend/.env.local`)

| Variable | Description |
|---|---|
| `GEMINI_API_KEY` | Google Gemini API key used by the chatbot |

**Important:** Never commit API keys, `.env.local` files or private Google Apps Script deployment URLs to the repository.

### Backend

| Variable | Description |
|---|---|
| `GEMINI_API_KEY` | Google Gemini API key used by the chatbot |

**Important:** Never commit API keys, `.env.local` files or private Google Apps Script deployment URLs to the repository.

---

## Deployment

The frontend and backend are deployed independently using Vercel, while registration forms connect directly to deployed Google Apps Script Web Apps.

### Frontend Deployment

- **Framework:** Vite
- **Root Directory:** `frontend`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Environment Variables:** `VITE_CHATBOT_API_URL` and the required `VITE_*_REGISTRATION_API_URL` endpoints

### Backend Deployment

- **Framework:** Next.js
- **Root Directory:** `backend`
- **Environment Variable:** `GEMINI_API_KEY`

### Registration Apps Script Deployment

- Each event uses a container-bound Google Apps Script project attached to its respective Google Sheet.
- Deploy each script as a **Web App** with:
  - **Execute as:** Me
  - **Who has access:** Anyone
- The deployed Web App receives `POST` payloads, records registration data in Google Sheets and saves uploaded files to Google Drive.

The frontend is connected to the custom domain:

**https://www.fiestron.in**

Both web applications are maintained within the same GitHub repository and deployed as separate Vercel projects.

---

## Performance & Optimisation

The website incorporates several performance considerations to maintain a smooth browsing experience:

- Optimised rendering for WebGL backgrounds.
- Pausing background effects when they are outside the viewport.
- Reduced animation workloads where possible.
- GPU-friendly CSS animations using transforms and opacity.
- Optimised image assets for faster loading.
- Client-side file size and type validation prior to Base64 encoding for form submissions.
- Responsive layouts across different screen sizes.

---

## Developer

**Atifa Sajida**

Web Development — FIESTRON '26

Responsible for developing the festival's web platform, implementing interactive website experiences, building the multi-event registration system and Google Workspace backend pipelines, integrating the AI chatbot and managing the frontend deployment.

---

## Credits

Developed for **FIESTRON 2026**, Department of Computer Science, K.C. College, Mumbai.

With contributions and support from the FIESTRON organising team.

**15–16 December 2026 | DEJA VU — You've Been Here Before**