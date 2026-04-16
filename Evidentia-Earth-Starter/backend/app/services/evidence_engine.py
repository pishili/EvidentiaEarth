from __future__ import annotations

from app.services.connectors import (
    SiteLocation,
    fetch_usgs_earthquakes,
    fetch_osm_context,
    estimate_local_slope,
)


def build_evidence(site: SiteLocation) -> list[dict]:
    evidence: list[dict] = []

    eq = fetch_usgs_earthquakes(site)
    features = eq.get("features", [])
    eq_count = len(features)
    max_mag = max(
        (f.get("properties", {}).get("mag", 0.0) or 0.0 for f in features),
        default=0.0,
    )
    evidence.append({
        "type": "seismic",
        "title": "Nearby earthquake history",
        "metric": {"event_count": eq_count, "max_magnitude": max_mag},
        "source": "USGS Earthquake Catalog",
    })

    osm = fetch_osm_context(site)
    elements = osm.get("elements", [])
    counts = {
        "highway": 0,
        "railway": 0,
        "waterway": 0,
        "industrial": 0,
        "hospital": 0,
    }
    for el in elements:
        tags = el.get("tags", {})
        if "highway" in tags:
            counts["highway"] += 1
        if "railway" in tags:
            counts["railway"] += 1
        if "waterway" in tags:
            counts["waterway"] += 1
        if tags.get("landuse") == "industrial":
            counts["industrial"] += 1
        if tags.get("amenity") == "hospital":
            counts["hospital"] += 1
    evidence.append({
        "type": "site_context",
        "title": "Nearby mapped infrastructure and land context",
        "metric": counts,
        "source": "OpenStreetMap / Overpass",
    })

    slope = estimate_local_slope(site)
    evidence.append({
        "type": "terrain",
        "title": "Local terrain steepness proxy",
        "metric": {
            "center_elevation_m": slope.get("center_elevation_m"),
            "max_neighbor_diff_m": slope.get("max_neighbor_diff_m"),
            "slope_proxy_degrees": slope.get("slope_proxy_degrees"),
        },
        "source": "OpenTopoData",
    })

    return evidence
