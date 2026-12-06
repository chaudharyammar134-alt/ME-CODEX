# CampusOS web app

This React app is the frontend foundation for CampusOS. It uses React, TypeScript, Vite, Tailwind CSS v4, Motion, and Lucide icons. Supabase will provide authentication, PostgreSQL, and file storage.

## Run in Codespaces

```bash
npm install
npm run dev
```

The Vite script starts through Node and binds to `0.0.0.0` so Codespaces can forward its port.

## Connect Supabase

1. Create a Supabase project for CampusOS.
2. Copy its Project URL and Publishable key into a local `.env.local` file using `.env.example` as a template.
3. Never put a Supabase Secret key in this frontend or commit `.env.local`.

The app detects whether the public connection values are configured. Auth and database operations will be added after the account approval and role-assignment rules are confirmed.
