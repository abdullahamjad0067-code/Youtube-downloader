import { useState, useCallback } from 'react'
import type { DownloadState } from '@/types'

export function useDownload() {
  const [state, setState] = useState<DownloadState>({
    status: 'idle',
    progress: 0,
    formatId: null,
  })

  const startDownload = useCallback(async (videoId: string, formatId: string, url: string) => {
    setState({ status: 'preparing', progress: 0, formatId })

    try {
      setState(s => ({ ...s, status: 'streaming', progress: 50 }))

      const res = await fetch('/api/download', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ video_id: videoId, format_id: formatId }),
      })

      if (!res.ok) throw new Error('Download failed')

      const blob = await res.blob()
      const downloadUrl = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = downloadUrl
      a.download = `${videoId}.mp4`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(downloadUrl)

      setState({ status: 'complete', progress: 100, formatId })
    } catch {
      setState({ status: 'error', progress: 0, formatId })
    }
  }, [])

  const reset = useCallback(() => {
    setState({ status: 'idle', progress: 0, formatId: null })
  }, [])

  return { downloadState: state, startDownload, reset }
}
