from sqlalchemy import Column, Integer, String, Text, Enum, Float, ForeignKey, JSON
from sqlalchemy.orm import relationship
from app.core.database import Base
import enum

class DifficultyLevel(str, enum.Enum):
    EASY = "Easy"
    MODERATE = "Moderate"
    HARD = "Hard"
    EXTREME = "Extreme"

class Trek(Base):
    __tablename__ = "treks"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True, nullable=False)
    slug = Column(String, unique=True, index=True) # For SEO friendly URLs
    region = Column(String, index=True)
    description = Column(Text)
    difficulty = Column(Enum(DifficultyLevel), default=DifficultyLevel.MODERATE)
    duration_days = Column(Integer)
    max_altitude_meters = Column(Integer)
    best_season = Column(String) # Comma separated e.g. "Spring,Autumn"
    image_url = Column(String, nullable=True) # Cover image
    price_npr = Column(Integer, nullable=True) # Starting price
    options = Column(JSON, nullable=True) # flexible package options
    
    # Relationships
    routes = relationship("Route", back_populates="trek", uselist=False)

class Route(Base):
    __tablename__ = "routes"

    id = Column(Integer, primary_key=True, index=True)
    trek_id = Column(Integer, ForeignKey("treks.id"))
    start_point = Column(String)
    end_point = Column(String)
    
    # Storing GeoJSON or simplified path as JSON
    # In a real GIS app we'd use PostGIS (Geometry type), 
    # but for this Phase 1/2 we'll store simple JSON structure
    coordinates = Column(Text) # JSON string of [[lat, lng], ...]
    
    trek = relationship("Trek", back_populates="routes")
