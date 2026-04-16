from fastapi import APIRouter
from app.api.routes_sites import load_site
from app.services.connectors import SiteLocation
from app.services.evidence_engine import build_evidence
from app.services.scoring import aggregate_site_score

router = APIRouter()


@router.get("/site/{site_id}")
def generate_report(site_id: int) -> dict:
    site = load_site(site_id)
    location = SiteLocation(latitude=site["latitude"], longitude=site["longitude"])
    evidence = build_evidence(location)
    score = aggregate_site_score(evidence)
    return {
        "site": site,
        "evidence": evidence,
        "score": score,
        "summary": (
            f"Site '{site['name']}' has an overall {score['risk_band']} screening risk "
            f"with score {score['overall_score']}."
        ),
    }
