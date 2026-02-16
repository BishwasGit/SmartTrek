from typing import Any, List, Optional
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from app.api import deps
from app.models.trek import Trek
from app.schemas.trek import Trek as TrekSchema

router = APIRouter()

@router.get("/", response_model=List[TrekSchema])
async def read_treks(
    db: AsyncSession = Depends(deps.get_db),
    skip: int = 0,
    limit: int = 100,
    duration_min: Optional[int] = None,
    duration_max: Optional[int] = None,
    difficulty: Optional[str] = None,
    q: Optional[str] = None,
) -> Any:
    """
    Retrieve treks with filtering.
    """
    query = select(Trek)

    if difficulty:
        query = query.where(Trek.difficulty == difficulty)
    
    if duration_min:
        query = query.where(Trek.duration_days >= duration_min)
    
    if duration_max:
        query = query.where(Trek.duration_days <= duration_max)
        
    if q:
        # Simple case-insensitive search on name or region
        search_term = f"%{q}%"
        query = query.where(
            (Trek.name.ilike(search_term)) | (Trek.region.ilike(search_term))
        )

    # Apply pagination
    query = query.offset(skip).limit(limit)
    
    result = await db.execute(query)
    treks = result.scalars().all()
    return treks

@router.get("/{slug}", response_model=TrekSchema)
async def read_trek(
    *,
    db: AsyncSession = Depends(deps.get_db),
    slug: str,
) -> Any:
    """
    Get trek by slug.
    """
    result = await db.execute(select(Trek).where(Trek.slug == slug))
    trek = result.scalars().first()
    if not trek:
        raise HTTPException(status_code=404, detail="Trek not found")
    return trek
