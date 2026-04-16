from __future__ import annotations

from dataclasses import dataclass
from typing import Any
import requests

TIMEOUT = 30


@dataclass
class SiteLocation:
    latitude: float
    longitude: float


def geocode_address(query: str) -> SiteLocation | None:
    url = "https://nominatim.openstreetmap.org/search"
    headers = {
        "User-Agent": "EvidentiaEarth/0.1 (contact: ladanks@gmail.com)"
    }
    params = {
        "q": query,
        "format": "jsonv2",
        "limit": 1,
    }
    resp = requests.get(url, params=params, headers=headers, timeout=TIMEOUT)
    resp.raise_for_status()
    data = resp.json()
    if not data:
        return None
    return SiteLocation(latitude=float(data[0]["lat"]), longitude=float(data[0]["lon"]))


def fetch_usgs_earthquakes(
    site: SiteLocation,
    radius_km: float = 100.0,
    start_time: str = "2015-01-01",
    end_time: str = "2026-04-16",
    min_magnitude: float = 2.5,
) -> dict[str, Any]:
    url = "https://earthquake.usgs.gov/fdsnws/event/1/query"
    params = {
        "format": "geojson",
        "latitude": site.latitude,
        "longitude": site.longitude,
        "maxradiuskm": radius_km,
        "starttime": start_time,
        "endtime": end_time,
        "minmagnitude": min_magnitude,
        "orderby": "time",
    }
    resp = requests.get(url, params=params, timeout=TIMEOUT)
    resp.raise_for_status()
    return resp.json()


def fetch_osm_context(site: SiteLocation, radius_m: int = 1000) -> dict[str, Any]:
    url = "https://overpass-api.de/api/interpreter"
    query = f"""
    [out:json][timeout:25];
    (
      way(around:{radius_m},{site.latitude},{site.longitude})[\"highway\"];
      way(around:{radius_m},{site.latitude},{site.longitude})[\"railway\"];
      nwr(around:{radius_m},{site.latitude},{site.longitude})[\"waterway\"];
      nwr(around:{radius_m},{site.latitude},{site.longitude})[\"landuse\"=\"industrial\"];
      nwr(around:{radius_m},{site.latitude},{site.longitude})[\"amenity\"=\"hospital\"];
    );
    out center;
    """
    resp = requests.post(url, data=query.encode("utf-8"), timeout=TIMEOUT)
    resp.raise_for_status()
    return resp.json()


def fetch_elevation(site: SiteLocation, dataset: str = "srtm90m") -> dict[str, Any]:
    url = f"https://api.opentopodata.org/v1/{dataset}"
    params = {"locations": f"{site.latitude},{site.longitude}"}
    resp = requests.get(url, params=params, timeout=TIMEOUT)
    resp.raise_for_status()
    return resp.json()


def estimate_local_slope(site: SiteLocation, step_deg: float = 0.0005) -> dict[str, Any]:
    import time
    locs = [
        ("center", SiteLocation(site.latitude, site.longitude)),
        ("north",  SiteLocation(site.latitude + step_deg, site.longitude)),
        ("south",  SiteLocation(site.latitude - step_deg, site.longitude)),
        ("east",   SiteLocation(site.latitude, site.longitude + step_deg)),
        ("west",   SiteLocation(site.latitude, site.longitude - step_deg)),
    ]
    # Batch all 5 into one API call to avoid rate limits
    coords = "&".join(f"{loc.latitude},{loc.longitude}" for _, loc in locs)
    url = "https://api.opentopodata.org/v1/srtm90m"
    resp = requests.get(url, params={"locations": "|".join(f"{loc.latitude},{loc.longitude}" for _, loc in locs)}, timeout=TIMEOUT)
    if resp.status_code == 429:
        return {"center_elevation_m": None, "max_neighbor_diff_m": None, "slope_proxy_degrees": None}
    resp.raise_for_status()
    results = resp.json().get("results", [])
    elevations = {name: (results[i].get("elevation") if i < len(results) else None) for i, (name, _) in enumerate(locs)}
    samples = {name: {"results": [{"elevation": elev}]} for name, elev in elevations.items()}

    def elev(payload: dict[str, Any]) -> float | None:
        results = payload.get("results", [])
        if not results:
            return None
        return results[0].get("elevation")

    center = elev(samples["center"])
    neighbors = [elev(samples[k]) for k in ("north", "south", "east", "west")]
    neighbors = [x for x in neighbors if x is not None]

    if center is None or not neighbors:
        return {"slope_proxy": None, "samples": samples}

    max_diff = max(abs(center - n) for n in neighbors)
    slope_ratio = max_diff / 55.0
    slope_degrees_est = round((slope_ratio * 45), 2) if slope_ratio < 1 else 45.0

    return {
        "center_elevation_m": center,
        "max_neighbor_diff_m": max_diff,
        "slope_proxy_degrees": slope_degrees_est,
        "samples": samples,
    }
