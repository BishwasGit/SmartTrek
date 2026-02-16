from typing import Optional, List
from pydantic import BaseModel

class TrekBase(BaseModel):
    name: str
    slug: str
    region: Optional[str] = None
    description: Optional[str] = None
    difficulty: Optional[str] = None
    duration_days: Optional[int] = None
    max_altitude_meters: Optional[int] = None
    best_season: Optional[str] = None
    image_url: Optional[str] = None
    price_npr: Optional[int] = None # Computed or stored field
    options: Optional[List[dict]] = None

class TrekCreate(TrekBase):
    pass

class TrekUpdate(TrekBase):
    pass

class TrekInDBBase(TrekBase):
    id: int

    class Config:
        from_attributes = True

class Trek(TrekInDBBase):
    pass
