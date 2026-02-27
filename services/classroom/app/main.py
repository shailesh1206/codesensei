from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api import websockets

app = FastAPI(title="CodeSensei AI Classroom Service", version="1.0.0")

# CORS middleware for frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Restrict this to dashboard in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(websockets.router, prefix="/ws", tags=["WebSockets"])

@app.get("/health")
async def health_check():
    return {"status": "healthy", "service": "classroom-websocket"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host="0.0.0.0", port=8002, reload=True)
