# Evidentia Earth Starter

Evidentia Earth is an AI-assisted evidence engine for site and land risk screening.

This starter repo includes:
- FastAPI backend
- data connectors for earthquakes, OSM context, elevation, and geocoding
- evidence scoring system
- simple Next.js frontend shell
- architecture and roadmap docs

## Quick start

### Backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Then open:
- API: http://localhost:8000/docs
- Frontend: http://localhost:3000

## Recommended next steps

1. Run the backend and frontend locally.
2. Create a site from the API docs.
3. Generate a report for that site.
4. Replace the slope proxy with a real DEM workflow.
5. Add flood and geology connectors.
