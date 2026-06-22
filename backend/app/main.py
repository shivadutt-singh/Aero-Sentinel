from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
import httpx
import logging

from app.core.config import settings
from app.api.routes import heatmap

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s"
)
logger = logging.getLogger(__name__)

# Enterprise State Management using Lifespan
class AppState:
    http_client: httpx.AsyncClient = None

state = AppState()

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Server start hote hi connection pool initialize hoga
    logger.info("Initializing ultra-low latency HTTP connection pool...")
    limits = httpx.Limits(max_keepalive_connections=10, max_connections=20)
    state.http_client = httpx.AsyncClient(limits=limits, timeout=5.0)
    yield
    # Server stop hote hi gracefully close hoga
    logger.info("Closing HTTP connection pool...")
    await state.http_client.aclose()

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    lifespan=lifespan
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.FRONTEND_URL, "http://127.0.0.1:5173"], 
    allow_credentials=True,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
)

app.include_router(heatmap.router, prefix="/api", tags=["Heatmap Dashboard"])

@app.get("/", tags=["Health Check"])
def health_check():
    return {"status": "online"}