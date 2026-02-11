from fastapi import FastAPI
from app.routers import analysis

app = FastAPI(title="Emotion Web Agent", version="0.1.0")

app.include_router(analysis.router, prefix="/api/v1")


@app.get("/api/v1/health")
async def health():
    return {"status": "ok"}
