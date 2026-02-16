from sqlalchemy import Column, Integer, String, ForeignKey, DateTime
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from app.core.database import Base

class SavedTrek(Base):
    __tablename__ = "saved_treks"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    trek_id = Column(Integer, ForeignKey("treks.id"), nullable=False)
    # Storing package name or index since packages are JSON in Trek model
    selected_package_name = Column(String, nullable=True) 
    
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    # Relationships
    user = relationship("User", backref="saved_treks")
    trek = relationship("Trek")
