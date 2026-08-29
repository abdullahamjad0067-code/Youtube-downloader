import re
import time
import asyncio
import httpx
import yt_dlp
from ..schemas.models import VideoInfo, VideoFormat, AudioFormat


_ANSI_RE = re.compile(r'\x1b\[[0-9;]*m')
_AVATAR_CACHE: dict[str, str] = {}


def _clean(msg: str) -> str:
    return _ANSI_RE.sub('', msg).strip()


def _fetch_channel_avatar(channel_url: str, fallback: str = "") -> str:
    if not channel_url:
        return fallback
    if channel_url in _AVATAR_CACHE:
        return _AVATAR_CACHE[channel_url]
    try:
        headers = {
            "User-Agent": (
                "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
                "AppleWebKit/537.36 (KHTML, like Gecko) "
                "Chrome/120.0.0.0 Safari/537.36"
            ),
            "Accept-Language": "en-US,en;q=0.9",
        }
        page_url = re.sub(r"/(about|videos|featured|community|playlists)$", "", channel_url.rstrip("/"))
        resp = httpx.get(page_url, timeout=5.0, follow_redirects=True, headers=headers)
        html = resp.text

        # avatar URLs are on yt3.googleusercontent.com with =sNN-c-k size params
        m = re.search(r'(https?://yt3\.googleusercontent\.com/[^"\'\\>\s]+?=s\d+-c[^"\'\\>\s]*)', html)
        if m:
            url = m.group(1).replace("\\u0026", "&").replace("&amp;", "&")
            url = re.sub(r"=s\d+(-c[^\"\'\\>\s]*)", "=s240\\1", url)
            _AVATAR_CACHE[channel_url] = url
            return url
    except Exception:
        pass

    _AVATAR_CACHE[channel_url] = fallback
    return fallback


_cache: dict[str, tuple[float, VideoInfo]] = {}
CACHE_TTL = 300


def _run_ytdl(url: str) -> dict:
    ydl_opts = {
        "quiet": True,
        "no_warnings": True,
        "extract_flat": False,
    }
    with yt_dlp.YoutubeDL(ydl_opts) as ydl:
        return ydl.extract_info(url, download=False)


def extract_info(url: str) -> VideoInfo:

    cached = _cache.get(url)
    if cached and time.time() - cached[0] < CACHE_TTL:
        return cached[1]

    try:
        info = _run_ytdl(url)
    except yt_dlp.utils.DownloadError as e:
        err_str = str(e).lower()
        if "private" in err_str:
            raise _ApiError("private_video", "This video is private.")
        if "age" in err_str or "restricted" in err_str:
            raise _ApiError("age_restricted", "This video is age-restricted.")
        if "removed" in err_str or "taken down" in err_str:
            raise _ApiError("removed", "This video has been removed.")
        if "unavailable" in err_str:
            raise _ApiError("unavailable", "This video is unavailable.")
        if "blocked" in err_str or "region" in err_str:
            raise _ApiError("region_blocked", "This video is blocked in your region.")
        if "timeout" in err_str:
            raise _ApiError("timeout", "Request timed out.")
        if "rate" in err_str or "too many" in err_str:
            raise _ApiError("rate_limited", "Too many requests.")
        if "instagram" in err_str and ("empty media" in err_str or "login" in err_str or "auth" in err_str):
            raise _ApiError("login_required", "Instagram requires login. Try a YouTube or TikTok link instead.")
        raise _ApiError("unknown", _clean(str(e)[:300]))
    except Exception as e:
        raise _ApiError("unknown", _clean(str(e)[:300]))

    title = info.get("title", "Unknown")
    description = (info.get("description") or "")[:300]
    thumbnail = info.get("thumbnail", "")
    duration = info.get("duration", 0)
    views = info.get("view_count", 0)
    upload_date_raw = info.get("upload_date", "")
    upload_date = (
        f"{upload_date_raw[:4]}-{upload_date_raw[4:6]}-{upload_date_raw[6:]}"
        if len(upload_date_raw) == 8
        else "Unknown"
    )
    channel = info.get("uploader") or info.get("channel") or "Unknown"
    channel_id = info.get("channel_id") or info.get("uploader_id") or ""
    channel_url = info.get("channel_url") or info.get("uploader_url") or ""
    if not channel_url and channel_id:
        channel_url = f"https://www.youtube.com/channel/{channel_id}"
    channel_avatar = (
        info.get("channel_avatar")
        or info.get("uploader_avatar")
        or ""
    )
    if not channel_avatar:
        for t in info.get("thumbnails") or []:
            tid = (t.get("id") or "").lower()
            if "avatar" in tid or "channel" in tid:
                channel_avatar = t.get("url", "")
                break
    if not channel_avatar:
        channel_avatar = _fetch_channel_avatar(channel_url, fallback=info.get("thumbnail", ""))
    channel_subs = _format_number(info.get("channel_subscriber_count", 0))
    is_live = info.get("is_live", False)
    is_private = info.get("availability", "") == "private"
    is_age_restricted = info.get("age_limit", 0) > 0

    video_formats: list[VideoFormat] = []
    audio_formats: list[AudioFormat] = []
    seen_video: set[str] = set()
    seen_audio: set[str] = set()

    for f in info.get("formats", []):
        height = f.get("height") or 0
        ext = f.get("ext", "mp4")
        vcodec = f.get("vcodec", "none")
        acodec = f.get("acodec", "none")
        raw_filesize = f.get("filesize") or f.get("filesize_approx") or 0
        fps = f.get("fps") or 30
        format_id = f.get("format_id", "")
        bitrate_k = f.get("tbr") or f.get("abr") or 0
        duration_s = info.get("duration", 0)

        if not raw_filesize and bitrate_k and duration_s:
            raw_filesize = int(bitrate_k * 1000 / 8 * duration_s)

        filesize = raw_filesize or 0

        if height and vcodec not in (None, "none"):
            key = f"v_{height}_{fps}_{ext}"
            if key not in seen_video:
                seen_video.add(key)
                video_formats.append(VideoFormat(
                    id=format_id,
                    label=f"{height}p",
                    resolution=f"{height}p",
                    fps=fps,
                    codec=vcodec.split(".")[0] if vcodec else "h264",
                    size=_format_size(filesize),
                    hasAudio=acodec not in (None, "none"),
                    extension=ext,
                ))

        if acodec not in (None, "none") and vcodec in (None, "none"):
            abr = f.get("abr") or 0
            key = f"a_{abr}_{ext}"
            if key not in seen_audio:
                seen_audio.add(key)
                label = "MP3" if ext == "mp3" else "M4A" if ext == "m4a" else "AAC"
                audio_formats.append(AudioFormat(
                    id=format_id,
                    label=f"{label} Audio",
                    bitrate=f"{int(abr)}kbps" if abr else "128kbps",
                    size=_format_size(filesize),
                    extension=ext,
                ))

    video_formats.sort(key=lambda x: int(x.resolution.replace("p", "")), reverse=True)
    audio_formats.sort(key=lambda x: int(x.bitrate.replace("kbps", "")) if "kbps" in x.bitrate else 0, reverse=True)

    best_video = video_formats[0] if video_formats else None

    result = VideoInfo(
        id=info.get("id", ""),
        title=title,
        description=_truncate(description, 300),
        thumbnail=thumbnail,
        duration=_format_duration(duration),
        durationSeconds=duration,
        views=views,
        uploadDate=upload_date,
        channelName=channel,
        channelAvatar=channel_avatar or "",
        channelSubscribers=channel_subs,
        isLive=is_live,
        isPrivate=is_private,
        isAgeRestricted=is_age_restricted,
        resolution=best_video.resolution if best_video else "N/A",
        fps=best_video.fps if best_video else 0,
        codec=best_video.codec if best_video else "N/A",
        videoFormats=video_formats,
        audioFormats=audio_formats,
    )

    _cache[url] = (time.time(), result)
    return result


async def extract_info_async(url: str) -> VideoInfo:
    return await asyncio.to_thread(extract_info, url)


def _format_duration(seconds: int) -> str:
    hrs, rem = divmod(seconds, 3600)
    mins, secs = divmod(rem, 60)
    if hrs:
        return f"{hrs}:{mins:02d}:{secs:02d}"
    return f"{mins}:{secs:02d}"


def _format_size(size: int) -> str:
    if size <= 0:
        return "~MB"
    if size < 1024 * 1024:
        return f"{size // 1024} KB"
    return f"{size // (1024 * 1024)} MB"


def _format_number(n: int) -> str:
    if n >= 1000000:
        return f"{n / 1000000:.1f}M"
    if n >= 1000:
        return f"{n / 1000:.1f}K"
    return str(n)


def _truncate(text: str, max_len: int) -> str:
    return text[:max_len] + "..." if len(text) > max_len else text


class _ApiError(Exception):
    def __init__(self, type: str, message: str):
        self.type = type
        self.message = message
        super().__init__(message)
