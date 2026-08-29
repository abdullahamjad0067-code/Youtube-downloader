import type { VideoInfo, ApiError } from '@/types'

const BASE = '/api'

export async function fetchVideoInfo(url: string): Promise<VideoInfo> {
  const res = await fetch(`${BASE}/info`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ url }),
  })
  if (!res.ok) {
    const err: ApiError = await res.json().catch(() => ({
      type: 'unknown' as const,
      message: 'Something went wrong. Try again.',
    }))
    throw err
  }
  return res.json()
}

export async function downloadVideo(videoId: string, formatId: string): Promise<Blob> {
  const res = await fetch(`${BASE}/download`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ video_id: videoId, format_id: formatId }),
  })
  if (!res.ok) throw new Error('Download failed')
  return res.blob()
}

export function getDownloadUrl(videoId: string, formatId: string): string {
  return `${BASE}/info/${videoId}/download/${formatId}`
}
