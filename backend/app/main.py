from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import ALLOWED_ORIGINS
from app.database import Base, engine
from app.routers import profiles, activities
from app.seed import seed_database

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Recife Space Tech - Orquestração de Eventos e Network",
    description="API para o ecossistema de tecnologia espacial de Recife (2026-2050)",
    version="1.0.0",
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routers
app.include_router(profiles.router, prefix="/api")
app.include_router(activities.router, prefix="/api")


@app.on_event("startup")
async def startup_event():
    seed_database()


@app.get("/api/health")
async def health_check():
    return {"status": "ok", "service": "Recife Space Tech API"}
