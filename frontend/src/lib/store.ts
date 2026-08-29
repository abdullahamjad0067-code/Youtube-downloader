import { create } from 'zustand'

export interface VideoFormat {
  id: string
  quality: string
  label: string
  size: string
  extension: string
  hasAudio: boolean
  hasVideo: boolean
}

export interface VideoInfo {
  title: string
  thumbnail: string
  duration: string
  author: string
  formats: VideoFormat[]
}

export interface Platform {
  id: string
  name: string
  icon: string
  color: string
}

interface AppState {
  url: string
  setUrl: (url: string) => void
  activePlatform: string
  setActivePlatform: (id: string) => void
  isExtracting: boolean
  videoInfo: VideoInfo | null
  error: string | null
  extract: () => Promise<void>
  reset: () => void
}

export const platforms: Platform[] = [
  { id: 'youtube', name: 'YouTube', icon: '▶', color: '#E11D2E' },
  { id: 'tiktok', name: 'TikTok', icon: '◆', color: '#000000' },
  { id: 'instagram', name: 'Instagram', icon: '📷', color: '#E4405F' },
  { id: 'twitter', name: 'X/Twitter', icon: '🐦', color: '#000000' },
  { id: 'facebook', name: 'Facebook', icon: '📹', color: '#1877F2' },
  { id: 'reddit', name: 'Reddit', icon: '💬', color: '#FF4500' },
]

export const useStore = create<AppState>((set, get) => ({
  url: '',
  setUrl: (url) => set({ url }),
  activePlatform: 'youtube',
  setActivePlatform: (id) => set({ activePlatform: id }),
  isExtracting: false,
  videoInfo: null,
  error: null,
  extract: async () => {
    const { url } = get()
    if (!url.trim()) return
    set({ isExtracting: true, error: null, videoInfo: null })
    try {
      const res = await fetch('/api/extract', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: url.trim() }),
      })
      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.detail || 'Failed to extract')
      }
      const data = await res.json()
      set({ videoInfo: data, isExtracting: false })
    } catch (e) {
      set({
        error: e instanceof Error ? e.message : 'Couldn\'t reach that link. Try again?',
        isExtracting: false,
      })
    }
  },
  reset: () => set({ url: '', videoInfo: null, error: null, isExtracting: false }),
}))
