# ClientFlow CRM

A clean, production-style full stack CRM project.

## Tech Stack
- **Frontend**: Next.js (App Router), React, TypeScript, Tailwind CSS
- **Backend**: Next.js (API Routes), Supabase Admin SDK
- **Database/Auth**: Supabase

## Setup Instructions

### 1. Supabase Setup
- Create a new project at [supabase.com](https://supabase.com).
- Run the contents of `schema.sql` in the SQL Editor.

### 2. Environment Variables
- Copy `frontend/.env.example` to `frontend/.env.local` and fill in your Supabase credentials.
- Copy `backend/.env.example` to `backend/.env.local` and fill in your Supabase credentials (including Service Role Key).

### 3. Installation
```bash
# Frontend
cd frontend
npm install
npm run dev

# Backend
cd backend
npm install
npm run dev
```

## Features
- Auth (Login/Register)
- Dashboard Stats
- Client Management (CRUD)
- Task Management (CRUD)
- Search & Filters
- Responsive Design
