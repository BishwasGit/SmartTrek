from app.core.database import SessionLocal
from app.models.trek import Trek
from sqlalchemy import text

async def check_data():
    async with SessionLocal() as session:
        # Check Treks
        result = await session.execute(text("SELECT count(*) FROM treks"))
        count = result.scalar()
        print(f"Total Treks in DB: {count}")
        
        result = await session.execute(text("SELECT name, slug FROM treks"))
        rows = result.fetchall()
        for row in rows:
            print(f"- {row[0]} ({row[1]})")

import asyncio
if __name__ == "__main__":
    asyncio.run(check_data())
