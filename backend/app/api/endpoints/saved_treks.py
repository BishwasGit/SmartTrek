from typing import Any, List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from sqlalchemy import delete
from sqlalchemy.orm import selectinload

from app.api import deps
from app.models.user import User
from app.models.trek import Trek
from app.models.saved_trek import SavedTrek
from app.schemas.saved_trek import SavedTrek as SavedTrekSchema, SavedTrekCreate

router = APIRouter()

@router.get("/", response_model=List[SavedTrekSchema])
async def read_saved_treks(
    db: AsyncSession = Depends(deps.get_db),
    current_user: User = Depends(deps.get_current_user),
    skip: int = 0,
    limit: int = 100,
) -> Any:
    """
    Retrieve saved treks for the current user.
    """
    # Eager load the trek relationship for the response schema
    result = await db.execute(
        select(SavedTrek)
        .where(SavedTrek.user_id == current_user.id)
        .options(selectinload(SavedTrek.trek))
        .offset(skip)
        .limit(limit)
    )
    saved_treks = result.scalars().all()
    return saved_treks

@router.post("/", response_model=SavedTrekSchema)
async def create_saved_trek(
    *,
    db: AsyncSession = Depends(deps.get_db),
    saved_trek_in: SavedTrekCreate,
    current_user: User = Depends(deps.get_current_user),
) -> Any:
    """
    Save a trek (with optional package selection).
    """
    # Check if already saved?
    result = await db.execute(
        select(SavedTrek).where(
            SavedTrek.user_id == current_user.id,
            SavedTrek.trek_id == saved_trek_in.trek_id,
            SavedTrek.selected_package_name == saved_trek_in.selected_package_name
        ).options(selectinload(SavedTrek.trek))
    )
    existing = result.scalars().first()
    if existing:
        return existing
        # raise HTTPException(status_code=400, detail="Trek already saved with this package")

    saved_trek = SavedTrek(
        user_id=current_user.id,
        trek_id=saved_trek_in.trek_id,
        selected_package_name=saved_trek_in.selected_package_name
    )
    db.add(saved_trek)
    await db.commit()
    await db.refresh(saved_trek)
    
    # Eager load the trek relationship for the response schema
    # from sqlalchemy.orm import selectinload # Moved to top
    result = await db.execute(
        select(SavedTrek)
        .where(SavedTrek.id == saved_trek.id)
        .options(selectinload(SavedTrek.trek))
    )
    saved_trek = result.scalars().first()
    
    return saved_trek

@router.delete("/{trek_id}", response_model=SavedTrekSchema)
async def delete_saved_trek(
    *,
    db: AsyncSession = Depends(deps.get_db),
    trek_id: int,
    current_user: User = Depends(deps.get_current_user),
    package_name: str = None # Optional query param to be specific
) -> Any:
    """
    Remove a saved trek.
    """
    query = select(SavedTrek).where(
        SavedTrek.user_id == current_user.id,
        SavedTrek.trek_id == trek_id
    ).options(selectinload(SavedTrek.trek))
    if package_name:
        query = query.where(SavedTrek.selected_package_name == package_name)
        
    result = await db.execute(query)
    saved_trek = result.scalars().first()
    
    if not saved_trek:
        raise HTTPException(status_code=404, detail="Saved trek not found")
        
    await db.delete(saved_trek)
    await db.commit()
    return saved_trek
