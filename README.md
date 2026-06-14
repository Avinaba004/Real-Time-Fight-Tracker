# SkyWatch Live

Real-time flight tracking web application displaying aircraft positions and details using the OpenSky Network API.

---

## Project Overview & Motivation

SkyWatch Live is designed to provide users with visual telemetry and tracking info for aircraft flying over or near their current location. By harnessing real-time state vectors from the OpenSky Network API and rendering them on a responsive map canvas, the application delivers immediate spatial awareness of active flights.

The core motivation of this project is to build a high-performance, responsive tracker utilizing modern web tech, separating concerns through a structured API gateway on the backend and an optimized React/Next.js dashboard on the frontend.

---

## Features (Planned)

- **Live Aircraft Tracking**: Real-time aircraft positions projected onto an interactive map.
- **Detailed Telemetry**: Altitude, velocity, heading, country of origin, and callsign information displayed in a details sidebar.
- **Flight History & Search**: Archive and look up historical track profiles of specific flights.
- **Interactive Map Layers**: Custom markers, aircraft icons oriented by heading, and geographic filters.
- **Real-time Live Streaming**: WebSockets or SSE for continuous, server-driven location updates.

---

## Tech Stack

### Frontend
- **Framework**: Next.js 15+ (App Router)
- **Styling**: Tailwind CSS
- **Programming Language**: TypeScript (Strict Mode)
- **Map Visuals**: Leaflet & React Leaflet
- **HTTP Client**: Axios
- **State Management**: Zustand
- **Telemetry Querying**: TanStack Query (React Query)
- **Code Standards**: ESLint & Prettier

### Backend
- **Web Framework**: FastAPI (Python 3.12+)
- **Server Gateway**: Uvicorn
- **HTTP Client**: HTTPX (Async communication)
- **Settings & Validation**: Pydantic Settings & Pydantic v2
- **Testing & Quality**: Pytest, Black, Ruff, Mypy

---

## Repository Structure

```
skywatch-live/
├── .github/
│   └── workflows/
├── frontend/
│   ├── app/                # Next.js pages, routing & layouts
│   ├── components/         # Reusable UI modules (Navbar, Map, etc.)
│   ├── lib/                # API and constant configurations
│   ├── store/              # Zustand state stores
│   ├── types/              # TypeScript declarations
│   ├── package.json
│   ├── tsconfig.json
│   └── eslint.config.js
└── backend/
    ├── app/
    │   ├── api/            # API routing (v1)
    │   ├── clients/        # OpenSky external client
    │   ├── services/       # Core business logic layer
    │   ├── core/           # Config and Logging setup
    │   └── main.py         # FastAPI App Entry point
    ├── .venv/              # Isolated python virtual environment
    ├── requirements.txt
    └── requirements-dev.txt
```

---

## Installation & Setup

### 1. Prerequisites
- Node.js (v20+ recommended)
- Python (3.12+ recommended)

### 2. Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create and activate virtual environment:
   ```bash
   python -m venv .venv
   # Windows:
   .venv\Scripts\activate
   # Unix/macOS:
   source .venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt -r requirements-dev.txt
   ```
4. Copy environment template and configure settings:
   ```bash
   cp .env.example .env
   ```

### 3. Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd ../frontend
   ```
2. Install Node packages:
   ```bash
   npm install
   ```

---

## Running the Applications

### Starting Backend Server
From the `backend/` directory:
```bash
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```
- Interactive Docs: [http://localhost:8000/docs](http://localhost:8000/docs)
- API Health Status: [http://localhost:8000/api/v1/health](http://localhost:8000/api/v1/health)

### Starting Frontend Server
From the `frontend/` directory:
```bash
npm run dev
```
- App Dashboard: [http://localhost:3000](http://localhost:3000)

---

## Development Workflow

- **Code Formatting**: Frontend uses Prettier (`npm run format`), Backend uses Black.
- **Linting**: Frontend runs ESLint (`npm run lint`), Backend runs Ruff.
- **TypeScript**: Perform compiler verification: `npx tsc --noEmit`.
