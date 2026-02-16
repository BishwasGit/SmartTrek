from fastapi import APIRouter
from app.api.endpoints import users, treks, login, interests, saved_treks, recommendations, chat

api_router = APIRouter()
api_router.include_router(login.router, tags=["login"])
api_router.include_router(users.router, prefix="/users", tags=["users"])
api_router.include_router(treks.router, prefix="/treks", tags=["treks"])
api_router.include_router(interests.router, prefix="/interests", tags=["interests"])
api_router.include_router(saved_treks.router, prefix="/mytreks", tags=["saved_treks"])
api_router.include_router(recommendations.router, prefix="/recommendations", tags=["recommendations"])
api_router.include_router(chat.router, prefix="/chat", tags=["chat"])
