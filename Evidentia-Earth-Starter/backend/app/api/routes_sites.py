from fastapi import APIRouter, HTTPException
from app.schemas.site import SiteCreate

router = APIRouter()

_FAKE_DB: list[dict] = []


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
    raise HTTPException(status_code=404, detail="site not found")


def load_site(site_id: int) -> dict:
    for site in _FAKE_DB:
        if site["id"] == site_id:
            return site
    raise HTTPException(status_code=404, detail="site not found")
