from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List, Optional
from app.api import deps
from app.schemas.trek import Trek as TrekSchema
from app.models.trek import DifficultyLevel
from app.services.recommendation import recommendation_service
from pydantic import BaseModel

router = APIRouter()

class RecommendationRequest(BaseModel):
    region: Optional[str] = None
    difficulty: Optional[DifficultyLevel] = None
    min_days: Optional[int] = None
    max_days: Optional[int] = None
    max_budget: Optional[float] = None

@router.post("/", response_model=List[TrekSchema])
async def get_recommendations(
    request: RecommendationRequest,
    db: AsyncSession = Depends(deps.get_db)
):
    """
    Get personalized trek recommendations based on user preferences.
    """
    treks = await recommendation_service.get_recommendations(
        db,
        region=request.region,
        difficulty=request.difficulty,
        min_days=request.min_days,
        max_days=request.max_days,
        max_budget=request.max_budget
    )
    return treks
