from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from app.models.interest import Interest

INITIAL_INTERESTS = [
    # Adventure Type
    {"name": "Guided Trek", "category": "Adventure Type", "icon": "Users"},
    {"name": "Independent Trek (FIT)", "category": "Adventure Type", "icon": "User"},
    {"name": "Luxury Lodge Trek", "category": "Adventure Type", "icon": "Crown"},
    {"name": "Teahouse Trek", "category": "Adventure Type", "icon": "Coffee"},
    {"name": "Camping Trek", "category": "Adventure Type", "icon": "Tent"},
    {"name": "Off the Beaten Path", "category": "Adventure Type", "icon": "Compass"},

    # Experience Level
    {"name": "Beginner", "category": "Experience Level", "icon": "BatteryLow"},
    {"name": "Intermediate", "category": "Experience Level", "icon": "BatteryMedium"},
    {"name": "Experienced", "category": "Experience Level", "icon": "BatteryFull"},
    {"name": "Professional/Technical", "category": "Experience Level", "icon": "Zap"},

    # Altitude Preference
    {"name": "Low Altitude (<3000m)", "category": "Altitude", "icon": "ArrowDown"},
    {"name": "Moderate Altitude (3000-5000m)", "category": "Altitude", "icon": "ArrowRight"},
    {"name": "High Altitude (>5000m)", "category": "Altitude", "icon": "ArrowUp"},
    {"name": "Extreme Altitude (>6000m)", "category": "Altitude", "icon": "MountainSnow"},

    # Duration
    {"name": "Short (< 5 Days)", "category": "Duration", "icon": "Clock"},
    {"name": "Medium (5-10 Days)", "category": "Duration", "icon": "Calendar"},
    {"name": "Long (10-20 Days)", "category": "Duration", "icon": "CalendarDays"},
    {"name": "Extended (> 20 Days)", "category": "Duration", "icon": "Infinity"},

    # Season (Optional but good to have)
    {"name": "Spring (Mar-May)", "category": "Season", "icon": "Sun"},
    {"name": "Autumn (Sep-Nov)", "category": "Season", "icon": "Leaf"},
    {"name": "Winter (Dec-Feb)", "category": "Season", "icon": "Snowflake"},
    {"name": "Monsoon (Jun-Aug)", "category": "Season", "icon": "CloudRain"},
]

async def init_interests(db: AsyncSession) -> None:
    for interest_data in INITIAL_INTERESTS:
        result = await db.execute(select(Interest).filter(Interest.name == interest_data["name"]))
        interest = result.scalars().first()
        
        if not interest:
            interest_in = Interest(**interest_data)
            db.add(interest_in)
            print(f"Adding interest: {interest_data['name']}")
    
    await db.commit()
    print("Interests seeded.")
