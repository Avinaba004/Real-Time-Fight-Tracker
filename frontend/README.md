# SkyWatch Live - Frontend

This is the Next.js frontend client for the SkyWatch Live application.

## Structure
- `app/`: Next.js App Router folders. Includes root layout, home dashboard, custom providers wrapper, and 404 handler.
- `components/`: Modular dashboard widgets such as `Navbar`, `Map`, `Sidebar`, and `Loader`.
- `lib/`: Axios setup (`api.ts`) and global constants (`constants.ts`).
- `store/`: Zustand global state managers.
- `types/`: Type definitions for flights, airports, and backend API responses.

## Setup
```bash
npm install
npm run dev
```
Runs the web app on [http://localhost:3000](http://localhost:3000).
