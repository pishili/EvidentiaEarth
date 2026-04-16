# Evidentia Earth — AI Evidence Engine for Site & Land Risk

## Core idea

Build a product that turns public geospatial, environmental, infrastructure, and site data into an **evidence-backed risk report** for a piece of land, address, or project site.

A user enters a location or uploads coordinates. The system gathers multiple data sources, analyzes them, and returns:

- risk flags
- evidence links
- summary reasoning
- map layers
- downloadable report
- API output for enterprise customers

This is strong for interviews **and** strong as a business because it shows:

- backend engineering
- data pipelines
- geospatial systems
- AI-assisted reasoning
- product thinking
- enterprise use case

## Why this is stronger than a generic demo

Most candidates build a chatbot or a toy dashboard. This project shows you can build a system that:

1. ingests real-world data
2. cleans and normalizes it
3. stores and indexes it
4. reasons across evidence
5. exposes both UI and API
6. could be sold to real buyers

## Possible customers

- geotechnical consultants
- land developers
- civil engineering firms
- environmental due-diligence teams
- mining and exploration teams
- insurance / property risk teams
- municipalities
- infrastructure planning teams

## What they would pay for

- faster site screening
- less manual research
- one report instead of checking many sources manually
- audit trail and citations for every conclusion
- repeatable evidence package for clients

## Product positioning

**Tagline:**  
AI-powered site intelligence with verifiable evidence.

**Simple pitch:**  
Enter a site location and get an evidence-backed report on land constraints, environmental signals, terrain factors, access, and development risk.

---

# MVP

## User flow

1. User enters address / lat-long / polygon
2. System resolves location
3. Pipeline fetches datasets relevant to that area
4. Rules + AI summarize findings
5. UI shows map + evidence panel + executive summary
6. User exports PDF report or JSON API response

## MVP outputs

- terrain / slope summary
- flood or water proximity signal
- land-use / zoning placeholder or public layer if available
- nearby infrastructure signal
- vegetation / land-cover change signal
- evidence cards with source references
- confidence score
- concise risk summary

## AI features

- natural language query over site data
- evidence-grounded summarization
- question answering over report outputs
- report generation for client-ready format
- contradiction detection between data sources

## Important principle

Do **not** make the AI invent conclusions. Make it produce a summary grounded in structured evidence. That makes the product much more credible and saleable.

---

# Skills this project teaches

## AI tooling

- LLM API integration
- retrieval-augmented generation
- tool calling / function calling
- evidence-grounded summarization
- prompt design for analysts and enterprise users
- evaluation of answer faithfulness
- model routing ideas
- embeddings for document or evidence retrieval

## Software engineering

- FastAPI backend
- Python ETL jobs
- PostGIS spatial queries
- optional ClickHouse analytics layer
- Docker and Docker Compose
- background jobs with Celery / RQ / simple worker
- auth and multi-tenant concepts
- report generation
- caching
- observability and logs

## Geospatial / domain

- GeoJSON
- raster vs vector data
- coordinate systems basics
- bounding box queries
- PostGIS spatial joins
- land-cover or change analysis
- map tiles
- leaflet / maplibre frontend
- site-based evidence modeling

## Product / business

- ICP definition
- pricing ideas
- feature scoping
- sales demo design
- proof of value metrics

---

# Suggested tech stack

## Backend
- Python
- FastAPI
- SQLAlchemy
- Postgres + PostGIS
- Redis
- Celery or RQ

## Data / geospatial
- GeoPandas
- Rasterio
- Shapely
- PyProj
- GDAL if needed later

## AI layer
- OpenAI-compatible LLM API
- embeddings for evidence retrieval
- Pydantic schemas for structured outputs

## Frontend
- Next.js
- TypeScript
- MapLibre GL JS or Leaflet
- Tailwind

## Infra
- Docker Compose locally
- AWS later if needed

---

# Exact GitHub repo structure

```text
Evidentia-Earth/
├── README.md
├── .env.example
├── .gitignore
├── docker-compose.yml
├── Makefile
├── docs/
│   ├── architecture.md
│   ├── product-brief.md
│   ├── data-sources.md
│   ├── prompt-strategy.md
│   ├── evaluation-plan.md
│   └── interview-story.md
├── backend/
│   ├── requirements.txt
│   ├── Dockerfile
│   ├── alembic.ini
│   ├── alembic/
│   └── app/
│       ├── main.py
│       ├── config.py
│       ├── db.py
│       ├── models/
│       │   ├── site.py
│       │   ├── evidence.py
│       │   ├── report.py
│       │   └── job.py
│       ├── schemas/
│       │   ├── site.py
│       │   ├── evidence.py
│       │   └── report.py
│       ├── api/
│       │   ├── routes_health.py
│       │   ├── routes_sites.py
│       │   ├── routes_reports.py
│       │   └── routes_chat.py
│       ├── services/
│       │   ├── geocode.py
│       │   ├── evidence_engine.py
│       │   ├── report_generator.py
│       │   ├── llm_service.py
│       │   └── scoring.py
│       ├── workers/
│       │   ├── tasks.py
│       │   └── queue.py
│       └── utils/
│           ├── logging.py
│           └── geo.py
├── data-pipeline/
│   ├── README.md
│   ├── sources/
│   │   ├── terrain.py
│   │   ├── hydro.py
│   │   ├── landcover.py
│   │   └── infrastructure.py
│   ├── processors/
│   │   ├── normalize.py
│   │   ├── enrich.py
│   │   └── spatial_index.py
│   ├── jobs/
│   │   ├── ingest_terrain.py
│   │   ├── ingest_hydro.py
│   │   └── build_site_snapshot.py
│   └── tests/
├── frontend/
│   ├── package.json
│   ├── next.config.js
│   ├── tsconfig.json
│   ├── app/
│   │   ├── page.tsx
│   │   ├── site/[id]/page.tsx
│   │   └── report/[id]/page.tsx
│   ├── components/
│   │   ├── MapView.tsx
│   │   ├── EvidenceCard.tsx
│   │   ├── RiskSummary.tsx
│   │   └── AskPanel.tsx
│   └── lib/
│       └── api.ts
├── prompts/
│   ├── summarize_site.md
│   ├── answer_question.md
│   └── generate_report.md
├── evals/
│   ├── faithfulness_cases.json
│   ├── report_quality_cases.json
│   └── run_eval.py
└── scripts/
    ├── bootstrap.sh
    ├── seed_demo_data.py
    └── demo_site_request.py
```

---

# Starter code

## backend/app/main.py

```python
from fastapi import FastAPI
from app.api.routes_health import router as health_router
from app.api.routes_sites import router as sites_router
from app.api.routes_reports import router as reports_router
from app.api.routes_chat import router as chat_router

app = FastAPI(title="Evidentia Earth API", version="0.1.0")

app.include_router(health_router)
app.include_router(sites_router, prefix="/sites", tags=["sites"])
app.include_router(reports_router, prefix="/reports", tags=["reports"])
app.include_router(chat_router, prefix="/chat", tags=["chat"])
```

## backend/app/api/routes_health.py

```python
from fastapi import APIRouter

router = APIRouter()

@router.get("/health")
def health() -> dict:
    return {"status": "ok"}
```

## backend/app/schemas/site.py

```python
from pydantic import BaseModel, Field

class SiteCreate(BaseModel):
    name: str = Field(..., min_length=1)
    latitude: float
    longitude: float

class SiteResponse(BaseModel):
    id: int
    name: str
    latitude: float
    longitude: float
```

## backend/app/api/routes_sites.py

```python
from fastapi import APIRouter
from app.schemas.site import SiteCreate

router = APIRouter()

_FAKE_DB = []

@router.post("")
def create_site(payload: SiteCreate) -> dict:
    site = {
        "id": len(_FAKE_DB) + 1,
        "name": payload.name,
        "latitude": payload.latitude,
        "longitude": payload.longitude,
    }
    _FAKE_DB.append(site)
    return site

@router.get("/{site_id}")
def get_site(site_id: int) -> dict:
    for site in _FAKE_DB:
        if site["id"] == site_id:
            return site
    return {"error": "site not found"}
```

## backend/app/services/evidence_engine.py

```python
from typing import Any

def build_site_evidence(latitude: float, longitude: float) -> list[dict[str, Any]]:
    # Placeholder output. Replace with real data source calls.
    return [
        {
            "type": "terrain",
            "title": "Moderate slope nearby",
            "severity": "medium",
            "source": "demo_terrain_dataset",
            "details": "Average slope within 250m buffer is 14 degrees.",
        },
        {
            "type": "hydrology",
            "title": "Water feature within 500m",
            "severity": "medium",
            "source": "demo_hydro_dataset",
            "details": "Mapped stream found 420m from site centroid.",
        },
    ]
```

## backend/app/services/llm_service.py

```python
from typing import Any

def summarize_evidence(site_name: str, evidence: list[dict[str, Any]]) -> dict[str, Any]:
    # Replace with real LLM call later.
    risks = [item["title"] for item in evidence]
    return {
        "summary": f"Site {site_name} has {len(evidence)} notable evidence signals.",
        "key_risks": risks,
        "confidence": 0.72,
        "disclaimer": "Prototype output. Review source evidence before decisions.",
    }
```

## backend/app/api/routes_reports.py

```python
from fastapi import APIRouter
from app.services.evidence_engine import build_site_evidence
from app.services.llm_service import summarize_evidence

router = APIRouter()

@router.get("/site/{site_id}")
def generate_report(site_id: int) -> dict:
    site_name = f"Site {site_id}"
    evidence = build_site_evidence(49.3, -123.1)
    summary = summarize_evidence(site_name, evidence)
    return {
        "site_id": site_id,
        "evidence": evidence,
        "summary": summary,
    }
```

## backend/app/api/routes_chat.py

```python
from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()

class ChatRequest(BaseModel):
    question: str
    site_id: int

@router.post("")
def ask_question(payload: ChatRequest) -> dict:
    return {
        "site_id": payload.site_id,
        "question": payload.question,
        "answer": "Prototype answer: this site shows moderate terrain and nearby water-related considerations.",
        "grounded": True,
    }
```

## frontend/app/page.tsx

```tsx
export default function HomePage() {
  return (
    <main style={{ padding: 24 }}>
      <h1>Evidentia Earth</h1>
      <p>AI-powered site intelligence with verifiable evidence.</p>
      <p>Start by creating a site and generating a report.</p>
    </main>
  );
}
```

## frontend/lib/api.ts

```ts
const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:8000";

export async function createSite(payload: {
  name: string;
  latitude: number;
  longitude: number;
}) {
  const res = await fetch(`${API_BASE}/sites`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return res.json();
}

export async function getReport(siteId: number) {
  const res = await fetch(`${API_BASE}/reports/site/${siteId}`);
  return res.json();
}
```

## docker-compose.yml

```yaml
version: "3.9"
services:
  backend:
    build: ./backend
    command: uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
    ports:
      - "8000:8000"
    volumes:
      - ./backend:/app

  frontend:
    image: node:20
    working_dir: /app
    command: sh -c "npm install && npm run dev"
    ports:
      - "3000:3000"
    volumes:
      - ./frontend:/app
    environment:
      NEXT_PUBLIC_API_BASE: http://localhost:8000
```

---

# Day-by-day plan

## Week 1 — foundation

### Day 1
- create repo
- write README
- set up backend FastAPI skeleton
- add health route
- push initial commit

### Day 2
- add site create/get endpoints
- define site/evidence/report schemas
- test with curl or Postman

### Day 3
- set up frontend Next.js app
- build homepage
- connect frontend to backend

### Day 4
- define evidence model
- implement fake evidence engine with structured evidence cards
- show evidence in UI

### Day 5
- add report endpoint
- generate simple summary object
- render risk summary in frontend

### Day 6
- add map component
- plot site location
- show evidence list next to map

### Day 7
- clean code
- improve README
- record short demo video

## Week 2 — real data and geospatial value

### Day 8
- choose 1 real public dataset
- ingest it into PostGIS
- document source and ingestion steps

### Day 9
- write first spatial query
- connect evidence output to real source data

### Day 10
- add second dataset
- build site buffer query logic

### Day 11
- implement scoring rules
- medium/high/low evidence severity

### Day 12
- improve report JSON format
- include source name, distance, metric, confidence

### Day 13
- add exportable report page
- prepare business demo scenario

### Day 14
- refactor and test
- add screenshots and architecture diagram

## Week 3 — AI layer

### Day 15
- design prompt for evidence-grounded summary
- call LLM with structured evidence input

### Day 16
- add ask-a-site endpoint
- answer only from evidence already gathered

### Day 17
- add citation-style references in output
- prevent unsupported claims

### Day 18
- create eval cases for hallucination and faithfulness
- test prompt behavior

### Day 19
- improve output structure
- add confidence and disclaimer handling

### Day 20
- build simple chat UI panel
- test 5 real site questions

### Day 21
- record second demo video
- update README with AI architecture

## Week 4 — business polish

### Day 22
- define ICP and pricing page draft
- choose one customer segment

### Day 23
- add sample customer report template
- write sales pitch script

### Day 24
- add authentication placeholder or multi-user concept notes
- document future SaaS features

### Day 25
- improve UI polish
- add loading and error states

### Day 26
- add background job for report generation
- make report generation asynchronous

### Day 27
- prepare interview talking points
- write STAR stories around architecture choices

### Day 28
- final cleanup
- make portfolio-ready landing page
- publish repo and demo screenshots

---

# AI tools to learn while building

Learn them in this order:

1. prompt design for structured outputs
2. function calling / tool use
3. embeddings and retrieval
4. evaluation for faithfulness
5. report generation workflows
6. agent patterns only after the above are solid

## Practical rule

Do not start with complex multi-agent systems. First become very strong at:
- clean tool interfaces
- structured outputs
- good evals
- grounded answers

That is what makes candidates stand out.

---

# What makes this sellable

## Why this can become a real product

It removes manual site due diligence work. That is expensive, repetitive, and easy to demo.

## Possible pricing

- solo / consultant: monthly plan + limited reports
- small firm: team plan + shared reports
- enterprise: API + private deployment + custom data sources

## Fastest path to first customer

Target one narrow audience first:
- small geotechnical consultants
or
- land acquisition / development screening teams

Then pitch:

“I can reduce your initial site screening time from hours to minutes.”

---

# Interview story

## Your narrative

“I built an AI-assisted evidence engine for site risk analysis. The system ingests geospatial and public environmental datasets, runs spatial queries, generates evidence cards with traceable sources, and uses an LLM only for grounded summarization and Q&A. I designed it to be both a technical portfolio project and a commercially viable product for site due diligence teams.”

This is a very strong story.

---

# Mock interview questions

## Product / architecture

1. Why did you choose an evidence engine instead of a generic chatbot?
2. How do you prevent hallucinations in report generation?
3. Why did you choose PostGIS for the MVP?
4. When would you add ClickHouse?
5. How would you support thousands of site reports per day?
6. How would you handle conflicting data sources?
7. What are the most important metrics for this product?
8. How would you monetize this?

## Backend

1. Design the API for creating a site report.
2. How would you make report generation asynchronous?
3. How would you model evidence records in the database?
4. How would you cache expensive geospatial queries?
5. How would you version data sources and report outputs?

## AI

1. What should the LLM do and not do in this system?
2. How would you evaluate answer faithfulness?
3. Why are structured outputs important here?
4. When would you use retrieval vs direct prompting?
5. How would you build trust in AI-generated recommendations?

## Geospatial

1. How would you compute risk signals within a radius of a site?
2. How do vector and raster data differ in your pipeline?
3. What spatial indexes would you use?
4. How would you deal with coordinate system issues?
5. How would you support polygon sites instead of a single point?

---

# Best next step

Build the MVP first with fake evidence and clean architecture. Then replace one evidence source at a time with real data. That keeps the project shippable and interview-ready early.
