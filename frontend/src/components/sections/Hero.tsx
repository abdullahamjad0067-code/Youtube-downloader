import { useState, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Link, Download, Play, ChevronDown } from 'lucide-react'

interface VideoInfo {
  id: string
  title: string
  thumbnail: string
  duration: string
  channelName: string
  channelAvatar: string
  videoFormats: { id: string; label: string; extension: string; size: string }[]
  audioFormats: { id: string; label: string; extension: string; size: string }[]
}

export function Hero() {
  const [url, setUrl] = useState('')
  const [fetching, setFetching] = useState(false)
  const [info, setInfo] = useState<VideoInfo | null>(null)
  const [error, setError] = useState('')
  const [downloading, setDownloading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [selectedFormat, setSelectedFormat] = useState('')
  const [formatOpen, setFormatOpen] = useState(false)
  const [downloadUrl, setDownloadUrl] = useState('')
  const formRef = useRef<HTMLFormElement>(null)

  async function handleFetch(e: React.FormEvent) {
    e.preventDefault()
    if (!url.trim()) return
    setFetching(true)
    setError('')
    setInfo(null)
    setProgress(0)
    setSelectedFormat('')

    try {
      const res = await fetch('/api/info', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: url.trim() }),
      })
      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.detail?.message || 'Failed to fetch video info')
      }
      const data: VideoInfo = await res.json()
      setInfo(data)
      setDownloadUrl(url.trim())
      if (data.videoFormats.length > 0) {
        setSelectedFormat(data.videoFormats[0].id)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setFetching(false)
    }
  }

  async function handleDownload() {
    if (!info || !selectedFormat) return
    setDownloading(true)
    setProgress(0)

    try {
      const startRes = await fetch('/api/download', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: downloadUrl, format_id: selectedFormat }),
      })
      if (!startRes.ok) {
        const err = await startRes.json()
        throw new Error(err.detail?.message || 'Download failed')
      }
      const { session_id } = await startRes.json()

      while (true) {
        await new Promise(r => setTimeout(r, 500))
        const r = await fetch(`/api/download/progress/${session_id}`)
        const p = await r.json()
        if (p.error) throw new Error(p.error)
        setProgress(Math.round(p.progress))
        if (p.progress >= 100) break
      }

      let fileRes = await fetch(`/api/download/result/${session_id}`)
      for (let i = 0; i < 30; i++) {
        if (fileRes.headers.get('Content-Type')?.startsWith('video/')) break
        const body = await fileRes.json()
        if (body.status === 'pending') {
          await new Promise(r => setTimeout(r, 500))
          fileRes = await fetch(`/api/download/result/${session_id}`)
        } else {
          if (!fileRes.ok) throw new Error(body.detail?.message || 'Download failed')
          break
        }
      }

      const reader = fileRes.body?.getReader()
      if (!reader) throw new Error('No response body')
      const parts: BlobPart[] = []
      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        parts.push(value)
      }

      const blob = new Blob(parts)
      const disp = fileRes.headers.get('Content-Disposition') || ''
      const ext = disp.match(/\.(\w+)/)?.[1] || 'mkv'
      const a = document.createElement('a')
      a.href = URL.createObjectURL(blob)
      a.download = `${info.title.replace(/[^a-zA-Z0-9]/g, '_')}.${ext}`
      a.click()
      URL.revokeObjectURL(a.href)

      setTimeout(() => {
        setDownloading(false)
        setProgress(0)
      }, 1000)
    } catch (err) {
      setDownloading(false)
      setProgress(0)
      setError(err instanceof Error ? err.message : 'Download failed')
    }
  }

  const allFormats = [
    ...(info?.videoFormats.map((f) => ({ ...f, group: 'Video' as const })) || []),
    ...(info?.audioFormats.map((f) => ({ ...f, group: 'Audio' as const })) || []),
  ]
  const currentFormat = allFormats.find((f) => f.id === selectedFormat)

  return (
    <section className="py-20 md:py-28 relative overflow-hidden">
      <div className="absolute right-[10%] top-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] animate-pulse-soft pointer-events-none hidden md:block" />

      <div className="container-main">
        <div className="grid md:grid-cols-[1fr_0.7fr] gap-12 items-center">
          <div className="relative z-10">
            <h1 className="text-[clamp(2.2rem,4.5vw,3.2rem)] font-semibold tracking-[-0.03em] leading-[1.08] text-text-primary">
              <span className="font-normal">Download any video.</span>
              <br />
              <span className="font-bold text-primary">In seconds.</span>
            </h1>

            <p className="text-lg text-text-secondary max-w-md mt-4">
              Paste a link and download videos in the highest quality available. No signup required.
            </p>

            <form ref={formRef} onSubmit={handleFetch} className="mt-8 rounded-2xl bg-bg-card border border-border p-1.5 pl-4 flex items-center gap-2">
              <Link className="h-4 w-4 text-text-muted shrink-0" />
              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="Paste YouTube, TikTok, Instagram link..."
                className="flex-1 bg-transparent text-sm text-text-primary placeholder:text-text-muted outline-none"
              />
              <div className="flex items-center gap-1.5">
                <kbd className="hidden sm:inline-flex items-center text-[11px] font-mono px-1.5 py-0.5 rounded bg-bg-muted text-text-muted">
                  Ctrl+V
                </kbd>
                <Button type="submit" size="sm" className="rounded-xl gap-1.5" disabled={fetching}>
                  <Download className="h-3.5 w-3.5" />
                  {fetching ? 'Fetching...' : 'Download'}
                </Button>
              </div>
            </form>

            {error && (
              <p className="text-xs text-error mt-2">{error}</p>
            )}

            <div className="flex items-center gap-2 mt-3">
              {['MP4', 'MP3', 'WebM', '4K'].map((format) => (
                <span
                  key={format}
                  className="text-xs px-3 py-1.5 rounded-full bg-bg-muted text-text-muted cursor-pointer"
                >
                  {format}
                </span>
              ))}
            </div>

            <p className="text-xs text-text-muted mt-4">
              Trusted by 2M+ users · No signup · No ads
            </p>
          </div>

          <div className="relative z-10">
            <div className="rounded-2xl border border-border bg-bg-card shadow-sm">
              {fetching ? (
                <>
                  <div className="aspect-video relative bg-bg-muted overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-shimmer" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-bg-elevated" />
                    </div>
                  </div>
                  <div className="p-4 space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-bg-elevated shrink-0" />
                      <div className="flex-1 space-y-2 overflow-hidden">
                        <div className="h-3.5 w-3/4 rounded bg-bg-elevated" />
                        <div className="h-3 w-1/3 rounded bg-bg-elevated" />
                      </div>
                    </div>
                    <div className="h-px bg-border" />
                    <div className="flex items-center gap-2">
                      <div className="h-9 flex-1 rounded-lg bg-bg-elevated" />
                      <div className="h-9 w-16 rounded-lg bg-bg-elevated" />
                    </div>
                  </div>
                </>
              ) : info ? (
                <>
                  <div className="aspect-video relative flex items-center justify-center bg-black overflow-hidden">
                    <img
                      src={info.thumbnail}
                      alt={info.title}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/20" />
                    <div className="w-12 h-12 rounded-full bg-black/70 flex items-center justify-center hover:bg-black/80 hover:scale-105 transition-all cursor-pointer relative z-10">
                      <Play className="h-5 w-5 text-white ml-0.5" />
                    </div>
                    <span className="absolute bottom-3 right-3 text-[11px] font-mono px-1.5 py-0.5 rounded bg-black/80 text-white/90 z-10">
                      {info.duration}
                    </span>
                  </div>

                  <div className="p-4 space-y-3">
                    <div className="flex items-start gap-3">
                      <img
                        src={info.channelAvatar || '/mrbeast.jpg'}
                        alt={info.channelName}
                        className="w-8 h-8 rounded-full shrink-0 object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = '/mrbeast.jpg'
                        }}
                      />
                      <div className="min-w-0 overflow-hidden">
                        <p className="text-sm font-medium text-text-primary truncate">
                          {info.title.split(' ').slice(0, 10).join(' ')}{info.title.split(' ').length > 10 ? '...' : ''}
                        </p>
                        <p className="text-xs text-text-muted mt-0.5 truncate">{info.channelName}</p>
                      </div>
                    </div>

                    {!downloading && progress === 0 && (
                      <>
                        <div className="h-px bg-border" />
                        <div className="flex items-center gap-2 relative">
                          <button
                            type="button"
                            onClick={() => setFormatOpen(!formatOpen)}
                            className="flex-1 flex items-center gap-2 h-9 px-3 rounded-lg bg-bg-muted text-xs text-text-muted cursor-pointer hover:bg-bg-elevated transition-colors"
                          >
                            <span>{currentFormat?.label || 'Select format'}</span>
                            {currentFormat?.size && (
                              <>
                                <span className="text-text-muted/60">&bull;</span>
                                <span>{currentFormat.size}</span>
                              </>
                            )}
                            <ChevronDown className="h-3 w-3 ml-auto text-text-muted/60" />
                          </button>
                          <Button
                            size="sm"
                            variant="default"
                            className="rounded-lg gap-1.5"
                            onClick={handleDownload}
                          >
                            <Download className="h-3.5 w-3.5" />
                            Get
                          </Button>

                          {formatOpen && (
                            <div className="absolute top-full left-0 right-16 mt-1 rounded-lg border border-border bg-bg-card shadow-lg z-20 max-h-48 overflow-y-auto">
                              {allFormats.map((fmt) => (
                                <button
                                  key={fmt.id}
                                  type="button"
                                  onClick={() => {
                                    setSelectedFormat(fmt.id)
                                    setFormatOpen(false)
                                  }}
                                  className={`w-full flex items-center justify-between px-3 py-2 text-xs text-left hover:bg-bg-muted transition-colors ${
                                    fmt.id === selectedFormat ? 'bg-primary-light text-primary' : 'text-text-secondary'
                                  }`}
                                >
                                  <span className="font-medium truncate">{fmt.label}</span>
                                  <span className="text-text-muted shrink-0">{fmt.size || fmt.group}</span>
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </>
                    )}

                    {downloading && (
                      <div className="space-y-1 relative">
                        <div className="h-1 bg-bg-muted rounded-full overflow-hidden relative">
                          <div
                            className="h-full bg-primary rounded-full transition-all duration-300 relative"
                            style={{ width: `${progress}%` }}
                          />
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
                        </div>
                        <div className="flex items-center justify-between">
                          <p className="text-[11px] text-text-muted">Downloading...</p>
                          <p className="text-[11px] text-text-muted font-mono">{Math.round(progress)}%</p>
                        </div>
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <>
                  <div className="aspect-video relative flex items-center justify-center bg-black overflow-hidden">
                    <img
                      src="https://img.youtube.com/vi/0e3GPea1Tyg/maxresdefault.jpg"
                      alt="Squid Game In Real Life thumbnail"
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/20" />
                    <div className="w-12 h-12 rounded-full bg-black/70 flex items-center justify-center hover:bg-black/80 hover:scale-105 transition-all cursor-pointer relative z-10">
                      <Play className="h-5 w-5 text-white ml-0.5" />
                    </div>
                    <span className="absolute bottom-3 right-3 text-[11px] font-mono px-1.5 py-0.5 rounded bg-black/80 text-white/90 z-10">
                      25:41
                    </span>
                  </div>

                  <div className="p-4 space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full shrink-0 overflow-hidden bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center text-white text-[10px] font-bold">
                        <img
                          src="/mrbeast.jpg"
                          alt="MrBeast"
                          className="w-full h-full object-cover"
                          onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
                        />
                      </div>
                      <div className="min-w-0 overflow-hidden">
                        <p className="text-sm font-medium text-text-primary truncate">
                          $456,000 Squid Game In Real Life!
                        </p> 
                        <p className="text-xs text-text-muted mt-0.5 truncate">MrBeast</p>
                      </div>
                    </div>

                    <div className="h-px bg-border" />

                    <div className="flex items-center gap-2">
                      <div className="flex-1 flex items-center gap-2 h-9 px-3 rounded-lg bg-bg-muted text-xs text-text-muted cursor-pointer">
                        <span>1080p MP4</span>
                        <span className="text-text-muted/60">&bull;</span>
                        <span>45 MB</span>
                        <ChevronDown className="h-3 w-3 ml-auto text-text-muted/60" />
                      </div>
                      <Button size="sm" variant="default" className="rounded-lg gap-1.5" disabled>
                        <Download className="h-3.5 w-3.5" />
                        Get
                      </Button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
