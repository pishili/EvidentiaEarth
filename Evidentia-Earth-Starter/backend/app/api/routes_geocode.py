from fastapi import APIRouter, HTTPException, Query
from app.services.connectors import geocode_address

router = APIRouter()


@router.get("/geocode")
def geocode(address: str = Query(..., description="Address or place name to geocode")):
    result = geocode_address(address)
    if result is None:
        raise HTTPException(status_code=404, detail="Address not found")
    return {
        "latitude": result.latitude,
        "longitude": result.longitude,
    }
