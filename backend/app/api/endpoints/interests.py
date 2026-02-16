from typing import Any, List
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from app.api import deps
from app.core.database import get_db
from app.models.interest import Interest
from app.models.user import User
from app.schemas.interest import Interest as InterestSchema, InterestUpdate

router = APIRouter()

@router.get("/", response_model=List[InterestSchema])
async def read_interests(
    db: AsyncSession = Depends(get_db),
    skip: int = 0,
    limit: int = 100,
) -> Any:
    """
    Retrieve interests.
    """
    result = await db.execute(select(Interest).offset(skip).limit(limit))
    return result.scalars().all()

@router.post("/me", response_model=List[InterestSchema])
async def update_user_interests(
    *,
    db: AsyncSession = Depends(get_db),
    update_data: InterestUpdate,
    current_user: User = Depends(deps.get_current_user),
) -> Any:
    """
    Update current user's interests.
    """
    interest_ids = update_data.interest_ids

    # clear existing interests (logic can be improved to merge)
    current_user.interests = []
    
    # fetch new interests
    result = await db.execute(select(Interest).where(Interest.id.in_(interest_ids)))
    new_interests = result.scalars().all()
    
    current_user.interests = new_interests
    db.add(current_user)
    await db.commit()
    await db.refresh(current_user)
    return current_user.interests
