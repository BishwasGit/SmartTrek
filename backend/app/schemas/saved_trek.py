from typing import Optional
from pydantic import BaseModel
from datetime import datetime
from .trek import Trek

class SavedTrekBase(BaseModel):
    selected_package_name: Optional[str] = None

class SavedTrekCreate(SavedTrekBase):
    trek_id: int

class SavedTrek(SavedTrekBase):
    id: int
    user_id: int
    trek_id: int
    created_at: datetime
    trek: Optional[Trek] = None  # To include Trek details in response

    class Config:
        from_attributes = True
