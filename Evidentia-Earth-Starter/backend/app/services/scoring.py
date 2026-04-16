from __future__ import annotations

from typing import Any


def clamp(value: float, low: float = 0.0, high: float = 1.0) -> float:
    return max(low, min(high, value))


def score_seismic(metric: dict[str, Any]) -> dict[str, float]:
    event_count = metric.get("event_count", 0)
    max_mag = metric.get("max_magnitude", 0.0)

    count_score = clamp(event_count / 50.0)
    mag_score = clamp(max_mag / 7.0)
    severity = round((0.45 * count_score) + (0.55 * mag_score), 3)
    confidence = 0.9
    return {"severity": severity, "confidence": confidence}


def score_terrain(metric: dict[str, Any]) -> dict[str, float]:
    slope_deg = metric.get("slope_proxy_degrees")
    if slope_deg is None:
        return {"severity": 0.0, "confidence": 0.2}

    if slope_deg < 5:
        severity = 0.1
    elif slope_deg < 15:
        severity = 0.35
    elif slope_deg < 30:
        severity = 0.7
    else:
        severity = 0.95

    confidence = 0.65
    return {"severity": severity, "confidence": confidence}


def score_site_context(metric: dict[str, Any]) -> dict[str, float]:
    industrial = metric.get("industrial", 0)
    railway = metric.get("railway", 0)
    waterway = metric.get("waterway", 0)
    highway = metric.get("highway", 0)

    severity = (
        0.35 * clamp(industrial / 5.0) +
        0.20 * clamp(railway / 3.0) +
        0.25 * clamp(waterway / 3.0) +
        0.20 * clamp(highway / 10.0)
    )
    confidence = 0.8
    return {"severity": round(severity, 3), "confidence": confidence}


def score_evidence_item(item: dict[str, Any]) -> dict[str, float]:
    etype = item["type"]
    metric = item["metric"]
    if etype == "seismic":
        return score_seismic(metric)
    if etype == "terrain":
        return score_terrain(metric)
    if etype == "site_context":
        return score_site_context(metric)
    return {"severity": 0.0, "confidence": 0.0}


def aggregate_site_score(evidence: list[dict[str, Any]]) -> dict[str, Any]:
    weights = {
        "terrain": 0.40,
        "seismic": 0.35,
        "site_context": 0.25,
    }

    weighted = 0.0
    details = []

    for item in evidence:
        s = score_evidence_item(item)
        w = weights.get(item["type"], 0.0)
        contribution = s["severity"] * s["confidence"] * w
        weighted += contribution
        details.append({
            "type": item["type"],
            "severity": s["severity"],
            "confidence": s["confidence"],
            "weight": w,
            "contribution": round(contribution, 3),
        })

    overall = round(weighted, 3)
    if overall < 0.25:
        band = "low"
    elif overall < 0.55:
        band = "moderate"
    elif overall < 0.8:
        band = "elevated"
    else:
        band = "high"

    return {
        "overall_score": overall,
        "risk_band": band,
        "details": details,
    }
