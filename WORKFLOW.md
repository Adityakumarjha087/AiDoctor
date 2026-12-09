# How HealthAI (AiDoctor) works

A single Next.js 16 App Router application: React pages for the UI and route handlers under
`src/app/api` for the backend. Users sign up and log in with NextAuth (credentials, JWT sessions),
upload a PDF medical report, the browser extracts its text, and the server asks Groq (Llama 3.3 70B)
for a structured analysis that is stored in MongoDB with the original file.

## Request and data flow

```mermaid
sequenceDiagram
    participant B as Browser (React pages)
    participant N as Next.js route handlers
    participant DB as MongoDB
    participant G as Groq API

    B->>N: POST /api/auth/register {name, email, password}
    N->>DB: create User (bcrypt hash)
    B->>N: POST /api/auth/callback/credentials (NextAuth)
    N->>DB: find User, compare password
    N-->>B: session cookie (JWT with user id)
    Note over B: FileUpload extracts PDF text with pdfjs-dist (worker from unpkg)
    B->>N: POST /api/reports/upload (multipart: file + text)
    N->>G: chat completion (llama-3.3-70b-versatile, JSON answer)
    G-->>N: summary, insights, recommendations, possible issues
    N->>DB: create Report (file bytes + analysis)
    B->>N: GET /api/reports
    N->>DB: find reports for the session user (without file bytes)
    N-->>B: report list for the dashboard
```

## Main components (`src/`)

| Path | Responsibility |
|---|---|
| `app/layout.tsx` | Root layout, fonts, NextAuth `SessionProvider`, navbar, and the inline script that applies the saved/OS theme before first paint. |
| `app/page.tsx` | Landing page. |
| `app/login`, `app/signup` | Credential forms (`signIn('credentials')`, `POST /api/auth/register`). |
| `app/dashboard/page.tsx` | Protected client page: lists reports, toggles the upload panel. |
| `app/api/auth/[...nextauth]` | NextAuth handler using `lib/auth.ts`. |
| `app/api/auth/register` | Creates a user with a bcrypt-hashed password. |
| `app/api/reports` | `GET`: the signed-in user's reports, newest first, without file data. |
| `app/api/reports/upload` | `POST`: requires a session, runs the AI analysis, stores the report. |
| `components/FileUpload.tsx` | Drag-and-drop PDF upload, client-side text extraction. |
| `components/ReportCard.tsx` | Expandable report with summary, insights, recommendations, possible issues. |
| `components/Navbar.tsx`, `components/ThemeToggle.tsx` | Navigation, session state, sun/moon theme button (choice saved in `localStorage`). |
| `lib/auth.ts` | NextAuth options: credentials provider, JWT session strategy, custom sign-in page. |
| `lib/dbConnect.ts` | Cached Mongoose connection (`MONGODB_URI`, checked on first use). |
| `lib/groq.ts` | Groq client (created on first use) and the analysis prompt; truncates text to about 15,000 characters. |

## Data model (MongoDB, Mongoose)

- `User`: `name`, `email`, `password` (bcrypt hash), `createdAt`.
- `Report`: `userId` (ref User), `fileName`, `fileType`, `fileData` (the uploaded file as a Buffer),
  `analysis` { `summary`, `insights[]`, `recommendations[]`, `possibleIssues[]`, `rawAiResponse` },
  `createdAt`.

## External services

- MongoDB (local or Atlas).
- Groq API for the analysis.
- unpkg.com serves the pdf.js worker to the browser; Google Fonts (Inter) via `next/font`.

## Local setup

```bash
npm install
# .env.local: MONGODB_URI, NEXTAUTH_SECRET, NEXTAUTH_URL=http://localhost:3000, GROQ_API_KEY
npm run dev        # http://localhost:3000
```

Without `GROQ_API_KEY` everything except report analysis works (upload returns an error).

## Tests and checks

There are no automated tests. Checks: `npm run build` (type check and production build, works
without any environment variables) and `npm run lint` (ESLint; it currently reports existing
`no-explicit-any` and hook-rule errors).

## Deployment

Not deployed. It fits Vercel (Next.js) once these exist: a MongoDB database reachable from the
internet (for example a free Atlas cluster), a Groq API key, and a `NEXTAUTH_SECRET`; set them and
`NEXTAUTH_URL` (the production URL) as environment variables, then deploy from the repository root.

## Environment variables (names only)

`MONGODB_URI`, `NEXTAUTH_SECRET`, `NEXTAUTH_URL`, `GROQ_API_KEY`.
