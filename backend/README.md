# SkyWatch Live - Backend

This is the FastAPI backend API for the SkyWatch Live application.

## Structure
- `app/api/v1/`: Versioned API routers (endpoints for health checks and flight data).
- `app/clients/`: HTTPX wrappers for consuming the OpenSky API.
- `app/services/`: Core logic processing calculations and formatting raw vectors.
- `app/core/`: Configuration loaders and logger modules.
- `app/main.py`: FastAPI entry point.

## Setup
```bash
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt -r requirements-dev.txt
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```
Runs the server on [http://localhost:8000](http://localhost:8000).
- Health check: [http://localhost:8000/api/v1/health](http://localhost:8000/api/v1/health)
- Interactive documentation: [http://localhost:8000/docs](http://localhost:8000/docs)
