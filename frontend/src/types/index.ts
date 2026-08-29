export interface VideoFormat {
  id: string
  label: string
  resolution: string
  fps: number
  codec: string
  size: string
  hasAudio: boolean
  extension: string
  bitrate?: string
}

export interface AudioFormat {
  id: string
  label: string
  bitrate: string
  size: string
  extension: string
}

export interface VideoInfo {
  id: string
  title: string
  description: string
  thumbnail: string
  duration: string
  durationSeconds: number
  views: number
  uploadDate: string
  channelName: string
  channelAvatar: string
  channelSubscribers: string
  isLive: boolean
  isPrivate: boolean
  isAgeRestricted: boolean
  resolution: string
  fps: number
  codec: string
  videoFormats: VideoFormat[]
  audioFormats: AudioFormat[]
}

export type ExtractErrorType =
  | 'invalid_url'
  | 'private_video'
  | 'age_restricted'
  | 'unavailable'
  | 'removed'
  | 'region_blocked'
  | 'timeout'
  | 'rate_limited'
  | 'network'
  | 'unknown'

export interface ApiError {
  type: ExtractErrorType
  message: string
}

export interface DownloadState {
  status: 'idle' | 'preparing' | 'streaming' | 'complete' | 'error'
  progress: number
  formatId: string | null
}

export interface ExtractResult {
  info: VideoInfo | null
  error: ApiError | null
  isLoading: boolean
}
