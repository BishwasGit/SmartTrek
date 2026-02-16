from typing import Optional, List
from datetime import datetime
from pydantic import BaseModel
from pydantic.networks import EmailStr
from app.models.user import UserRole
from app.schemas.interest import Interest

# ... Token schemas ...

# ... Token schemas ...

class UserBase(BaseModel):
    email: EmailStr
    full_name: Optional[str] = None
    is_active: Optional[bool] = True

class UserCreate(UserBase):
    password: str

class UserUpdate(UserBase):
    password: Optional[str] = None

class UserInDBBase(UserBase):
    id: int
    role: UserRole
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None
    interests: List[Interest] = []

    class Config:
        from_attributes = True

class User(UserInDBBase):
    pass

class UserInDB(UserInDBBase):
    hashed_password: str
