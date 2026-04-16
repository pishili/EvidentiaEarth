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
