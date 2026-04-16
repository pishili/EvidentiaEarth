# Architecture

User Request
    ↓
Frontend / API client
    ↓
FastAPI Backend
    ↓
Evidence Engine
    ↓
Connectors (USGS / Overpass / OpenTopoData / Nominatim)
    ↓
Scoring Layer
    ↓
LLM Summary Layer (future)
    ↓
Report Output

## Current MVP connectors
- USGS Earthquake Catalog
- Overpass API (OpenStreetMap)
- OpenTopoData
- Nominatim geocoding

## Future connectors
- flood / hydro maps
- geology / soils
- geochemistry / contamination
- satellite land-cover change
