from pydantic import BaseModel


class InfoRequest(BaseModel):
    url: str


class DownloadRequest(BaseModel):
    url: str
    format_id: str


class VideoFormat(BaseModel):
    id: str
    label: str
    resolution: str
    fps: int
    codec: str
    size: str
    hasAudio: bool
    extension: str


class AudioFormat(BaseModel):
    id: str
    label: str
    bitrate: str
    size: str
    extension: str


class VideoInfo(BaseModel):
    id: str
    title: str
    description: str
    thumbnail: str
    duration: str
    durationSeconds: int
    views: int
    uploadDate: str
    channelName: str
    channelAvatar: str
    channelSubscribers: str
    isLive: bool
    isPrivate: bool
    isAgeRestricted: bool
    resolution: str
    fps: int
    codec: str
    videoFormats: list[VideoFormat]
    audioFormats: list[AudioFormat]


class ErrorResponse(BaseModel):
    type: str
    message: str
