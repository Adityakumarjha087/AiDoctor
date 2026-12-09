# Digital Health Assistant

A full-stack Next.js application that allows users to securely upload medical reports and receive AI-powered insights using Groq API (Llama 3).

**Live demo:** not hosted yet. It needs a MongoDB database, a Groq API key and a NextAuth secret,
which are not provisioned anywhere; run it locally with the steps below. Architecture and data flow:
[WORKFLOW.md](WORKFLOW.md).

## Screenshots

From a local run (the dashboard shows a sample report inserted for the screenshot). The theme follows
the OS setting until the sun/moon button is used; the choice is remembered.

| Light | Dark |
|---|---|
| ![Landing page, light](docs/screenshots/light-home.png) | ![Landing page, dark](docs/screenshots/dark-home.png) |
| ![Dashboard, light](docs/screenshots/light-dashboard.png) | ![Dashboard, dark](docs/screenshots/dark-dashboard.png) |
| ![Login, light](docs/screenshots/light-login.png) | ![Login, dark](docs/screenshots/dark-login.png) |

<img src="docs/screenshots/mobile-home.png" alt="Landing page on a phone" width="260">

## Features

- **Secure Authentication**: Signup and Login using NextAuth and MongoDB.
- **Medical Report Upload**: Drag-and-drop PDF upload.
- **AI Analysis**: Automated text extraction and analysis using Groq SDK.
- **Personal Dashboard**: Track and manage all your medical insights in one place.
- **Premium UI**: Modern dark-mode design with glassmorphism and smooth animations.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Database**: MongoDB (Mongoose)
- **Auth**: NextAuth.js
- **AI**: Groq API (Llama 3.3 70B)
- **Styling**: Vanilla CSS
- **Icons**: Lucide React

## Setup Instructions

1. **Clone the repository** (or use the provided files).
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Configure Environment Variables**:
   Create a `.env.local` file in the root directory and add the following:
   ```env
   MONGODB_URI=your_mongodb_connection_string
   NEXTAUTH_SECRET=your_random_secret_string
   NEXTAUTH_URL=http://localhost:3000
   GROQ_API_KEY=your_groq_api_key
   ```
4. **Run the development server**:
   ```bash
   npm run dev
   ```
5. **Open the app**: Navigate to `http://localhost:3000`.

## Disclaimer

This application is for demonstration and informational purposes only. It does not provide medical advice. Always consult with a qualified healthcare professional for medical concerns.
