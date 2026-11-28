
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import httpx
from routers.quran import router as quran_router
from routers.ask import router as ask_router
from routers.duas import router as duas_router
from routers.hijri import router as hijri_router
from routers.asma import router as asma_router
from routers import tafsir
app = FastAPI(
    title="BAYYINAH API",
    description="Islamic Intelligent Assistant",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
    "http://localhost:5173",
    "https://bayyinah-tq1m.onrender.com",
],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(quran_router, prefix="/api")
app.include_router(ask_router, prefix="/api")
app.include_router(duas_router, prefix="/api")
app.include_router(tafsir.router, prefix="/api")
app.include_router(hijri_router, prefix="/api")
app.include_router(asma_router, prefix="/api")

@app.get("/")
def home():
    return {
        "message": "Welcome to BAYYINAH",
        "status": "Backend is running"
    }

@app.get("/api/health")
def health():
    return {
        "status": "healthy",
        "application": "BAYYINAH"
    }



