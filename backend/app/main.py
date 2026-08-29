from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .routers import info, download

app = FastAPI(
    title="TubeFetch API",
    description="YouTube video & audio downloader API",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:4173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(info.router, prefix="/api", tags=["Info"])
app.include_router(download.router, prefix="/api", tags=["Download"])


@app.get("/health")
async def health():
    return {"status": "ok"}
