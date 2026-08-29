import re
import asyncio
import uuid
import tempfile
import shutil
import yt_dlp
from urllib.parse import quote
from pathlib import Path
from fastapi import APIRouter, HTTPException
from fastapi.responses import FileResponse
from starlette.background import BackgroundTask
from ..schemas.models import DownloadRequest

_ANSI_RE = re.compile(r'\x1b\[[0-9;]*m')
_DOWNLOAD_DIR = Path(tempfile.gettempdir()) / "tubefetch"
_progress: dict[str, float] = {}
_results: dict[str, str] = {}
_errors: dict[str, str] = {}


def _clean(msg: str) -> str:
    return _ANSI_RE.sub('', msg).strip()


router = APIRouter()

MIME_TYPES = {
    "mp4": "video/mp4",
    "webm": "video/webm",
    "mkv": "video/x-matroska",
    "m4a": "audio/mp4",
    "mp3": "audio/mpeg",
    "opus": "audio/opus",
    "ogg": "audio/ogg",
    "wav": "audio/wav",
}


def _sanitize_filename(name: str, max_len: int = 100) -> str:
    name = re.sub(r'[\x00-\x1f\x7f/\\:*?"<>|]', "", name)
    name = name.strip(". ")
    return name[:max_len] or "video"


def _run_ytdl(url: str, format_selector: str, output_dir: Path, sid: str) -> None:
    output_dir.mkdir(parents=True, exist_ok=True)
    outtmpl = str(output_dir / "%(title).120s_%(id)s.%(ext)s")

    def hook(d: dict):
        if d.get("status") == "downloading":
            total = d.get("total_bytes") or d.get("total_bytes_estimate") or 0
            downloaded = d.get("downloaded_bytes", 0)
            if total > 0:
                _progress[sid] = min(downloaded / total * 100, 99.9)

    ydl_opts = {
        "quiet": True,
        "no_warnings": True,
        "format": format_selector,
        "outtmpl": outtmpl,
        "windowsfilenames": True,
        "merge_output_format": "mkv",
        "progress_hooks": [hook],
    }
    try:
        with yt_dlp.YoutubeDL(ydl_opts) as ydl:
            info = ydl.extract_info(url, download=True)
            filename = ydl.prepare_filename(info)
            actual = Path(filename)
            if not actual.exists():
                stem = actual.stem
                for p in output_dir.iterdir():
                    if p.stem == stem:
                        actual = p
                        break
            _results[sid] = str(actual)
            _progress[sid] = 100.0
    except yt_dlp.utils.DownloadError as e:
        _errors[sid] = _clean(str(e)[:200])
    except Exception as e:
        _errors[sid] = f"Download failed: {_clean(str(e)[:100])}"


@router.post("/download")
async def start_download(req: DownloadRequest):
    if not req.url.strip():
        raise HTTPException(400, detail={"type": "invalid_url", "message": "No URL provided"})

    sid = uuid.uuid4().hex[:12]
    output_dir = _DOWNLOAD_DIR / sid
    _progress[sid] = 0.0
    format_selector = f"{req.format_id}+bestaudio/{req.format_id}/best" if req.format_id else "best"

    loop = asyncio.get_event_loop()
    loop.run_in_executor(None, _run_ytdl, req.url, format_selector, output_dir, sid)

    return {"session_id": sid}


@router.get("/download/progress/{sid}")
async def get_progress(sid: str):
    if sid in _errors:
        return {"progress": -1, "error": _errors[sid]}
    return {"progress": _progress.get(sid, 0)}


@router.get("/download/result/{sid}")
async def get_result(sid: str):
    file_path = _results.get(sid)
    if not file_path:
        if sid in _errors:
            raise HTTPException(400, detail={"type": "download_failed", "message": _errors[sid]})
        return {"status": "pending", "progress": _progress.get(sid, 0)}

    dl_path = Path(file_path)
    if not dl_path.exists():
        raise HTTPException(500, detail={"type": "unknown", "message": "File not found"})

    ext = dl_path.suffix.lstrip(".") or "mkv"
    media_type = MIME_TYPES.get(ext, "application/octet-stream")
    title = _sanitize_filename(dl_path.stem)
    filename_ascii = title.encode("ascii", "ignore").decode() or "video"
    filename_utf8 = quote(f"{title}.{ext}")

    def cleanup():
        shutil.rmtree(dl_path.parent, ignore_errors=True)
        _progress.pop(sid, None)
        _results.pop(sid, None)
        _errors.pop(sid, None)

    return FileResponse(
        path=dl_path,
        media_type=media_type,
        headers={
            "Content-Disposition": (
                f'attachment; filename="{filename_ascii}.{ext}"; '
                f"filename*=UTF-8''{filename_utf8}"
            ),
            "Cache-Control": "no-store",
        },
        filename=f"{filename_ascii}.{ext}",
        background=BackgroundTask(cleanup),
    )
