from typing import Optional
from pydantic import BaseModel

class InterestBase(BaseModel):
    name: str
    category: str
    icon: Optional[str] = None

class InterestCreate(InterestBase):
    pass

class Interest(InterestBase):
    id: int

    class Config:
        from_attributes = True

class InterestUpdate(BaseModel):
    interest_ids: list[int]
