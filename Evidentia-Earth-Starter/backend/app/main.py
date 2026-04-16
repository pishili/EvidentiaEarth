from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.routes_health import router as health_router
from app.api.routes_sites import router as sites_router
from app.api.routes_reports import router as reports_router
from app.api.routes_geocode import router as geocode_router

app = FastAPI(title="Evidentia Earth API", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health_router)
app.include_router(geocode_router, tags=["geocode"])
app.include_router(sites_router, prefix="/sites", tags=["sites"])
app.include_router(reports_router, prefix="/reports", tags=["reports"])
