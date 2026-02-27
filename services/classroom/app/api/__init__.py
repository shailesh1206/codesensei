from fastapi import APIRouter
from . import websockets

router = APIRouter()
router.include_router(websockets.router)
