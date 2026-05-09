"""FastAPI application entrypoint."""

from __future__ import annotations

from pathlib import Path

from fastapi import FastAPI
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware

from backend.api.router import api_router
from backend.api.websocket import router as websocket_router
from backend.config import PROJECT_ROOT, settings


FRONTEND_DIST = PROJECT_ROOT / "frontend" / "dist"


def create_app() -> FastAPI:
    app = FastAPI(
        title="Paper PPT Agent",
        version="0.1.0",
        description="Generate editable PowerPoint presentations from academic paper PDFs or TeX source packages.",
    )
    app.add_middleware(
        CORSMiddleware,
        allow_origins=["*"],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    settings.workspaces_dir.mkdir(parents=True, exist_ok=True)
    settings.runtime_dir.mkdir(parents=True, exist_ok=True)

    @app.get("/healthz")
    async def healthcheck() -> dict[str, str]:
        return {"status": "ok"}

    app.include_router(api_router)
    app.include_router(websocket_router)
    mount_frontend(app, FRONTEND_DIST)
    return app


def mount_frontend(app: FastAPI, dist_dir: Path) -> None:
    """Serve the built React app from the backend in production/local use."""
    index_file = dist_dir / "index.html"
    if not index_file.exists():
        @app.get("/")
        async def root() -> dict[str, str]:
            return {
                "name": "Paper PPT Agent",
                "frontend": "Build the frontend or open http://127.0.0.1:5173 in development.",
            }

        return

    app.mount("/assets", StaticFiles(directory=dist_dir / "assets"), name="frontend-assets")

    @app.get("/{full_path:path}", include_in_schema=False)
    async def serve_spa(full_path: str) -> FileResponse:
        requested = (dist_dir / full_path).resolve()
        dist_root = dist_dir.resolve()
        if requested.is_file() and requested.is_relative_to(dist_root):
            return FileResponse(requested)
        return FileResponse(index_file)


app = create_app()
