from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from app.core.config import settings
from app.core.security import get_password_hash
from app.models.user import User, UserRole

async def init_db(db: AsyncSession) -> None:
    # 1. Create Admin User
    admin_email = "admin@smarttrek.com"
    result = await db.execute(select(User).filter(User.email == admin_email))
    admin = result.scalars().first()
    
    if not admin:
        admin_in = User(
            email=admin_email,
            hashed_password=get_password_hash("admin123"),
            full_name="Admin User",
            role=UserRole.ADMIN,
            is_active=True,
        )
        db.add(admin_in)
        await db.commit()
        await db.refresh(admin_in)
        print(f"Admin user created: {admin_email}")
    else:
        print(f"Admin user already exists: {admin_email}")

    # 2. Create Normal User
    user_email = "trekker@smarttrek.com"
    result = await db.execute(select(User).filter(User.email == user_email))
    user = result.scalars().first()

    if not user:
        user_in = User(
            email=user_email,
            hashed_password=get_password_hash("trekker123"),
            full_name="Trekker User",
            role=UserRole.TREKKER,
            is_active=True,
        )
        db.add(user_in)
        await db.commit()
        await db.refresh(user_in)
        print(f"Normal user created: {user_email}")
    else:
        print(f"Normal user already exists: {user_email}")
