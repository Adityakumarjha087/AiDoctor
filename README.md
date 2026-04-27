# Digital Health Assistant

A full-stack Next.js application that allows users to securely upload medical reports and receive AI-powered insights using Groq API (Llama 3).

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
