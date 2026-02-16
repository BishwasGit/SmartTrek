import asyncio
import logging
import sys
from app.core.database import SessionLocal
from app.db.init_db import init_db
from app.db.init_interests import init_interests
from app.db.init_treks import init_treks

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

async def create_init_db() -> None:
    logger.info("Creating initial data")
    async with SessionLocal() as session:
        await init_db(session)
        await init_interests(session)
        await init_treks(session)
    logger.info("Initial data created")

def main() -> None:
    logger.info("Main entry point for seeding")
    asyncio.run(create_init_db())

if __name__ == "__main__":
    main()
