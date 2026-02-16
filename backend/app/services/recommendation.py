from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from sqlalchemy import or_, and_
from typing import List, Optional
from app.models.trek import Trek, DifficultyLevel

class RecommendationService:
    async def get_recommendations(
        self,
        db: AsyncSession,
        region: Optional[str] = None,
        difficulty: Optional[DifficultyLevel] = None,
        min_days: Optional[int] = None,
        max_days: Optional[int] = None,
        max_budget: Optional[float] = None,
        limit: int = 5
    ) -> List[Trek]:
        """
        Get trek recommendations based on user preferences.
        This uses a Content-Based Filtering approach (Rule-Based for now).
        """
        query = select(Trek)
        filters = []

        # 1. Region Filter
        if region and region != "All":
            # flexible matching (e.g. "Everest" matches "Everest Region")
            filters.append(Trek.region.ilike(f"%{region}%"))

        # 2. Difficulty Filter
        if difficulty:
            filters.append(Trek.difficulty == difficulty)

        # 3. Duration Range
        if min_days:
            filters.append(Trek.duration_days >= min_days)
        if max_days:
            filters.append(Trek.duration_days <= max_days)

        # 4. Budget Filter (Price)
        if max_budget:
             # Check if price_npr is not null and less than max_budget
             filters.append(and_(Trek.price_npr.isnot(None), Trek.price_npr <= max_budget))

        if filters:
            query = query.filter(and_(*filters))

        # Randomize or order by some criteria? For now, let's order by name or popularity (if we had it)
        # To make it feel dynamic, we might want random ordering if no strong match, 
        # but for relevance consistency, let's just return matches.
        
        result = await db.execute(query.limit(limit))
        return result.scalars().all()

recommendation_service = RecommendationService()
