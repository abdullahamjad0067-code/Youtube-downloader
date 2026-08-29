import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Download } from 'lucide-react'
import { cn } from '@/lib/utils'

type TabId = 'mp4' | 'mp3' | 'webm'

interface FormatRow {
  label: string
  size: string
  use: string
}

const tabs: { id: TabId; label: string }[] = [
  { id: 'mp4', label: 'MP4' },
  { id: 'mp3', label: 'MP3' },
  { id: 'webm', label: 'WebM' },
]

const formatData: Record<TabId, FormatRow[]> = {
  mp4: [
    { label: '4K (2160p)', size: '~1.2GB/min', use: 'Best for large screens' },
    { label: '1080p', size: '~350MB/min', use: 'Standard HD' },
    { label: '720p', size: '~150MB/min', use: 'Balanced quality/size' },
    { label: '480p', size: '~60MB/min', use: 'Mobile friendly' },
  ],
  mp3: [
    { label: '320kbps', size: '~2.4MB/min', use: 'Best quality' },
    { label: '192kbps', size: '~1.4MB/min', use: 'Standard' },
    { label: '128kbps', size: '~1MB/min', use: 'Space saver' },
  ],
  webm: [
    { label: '4K VP9', size: '~800MB/min', use: 'Best compression' },
    { label: '1080p VP9', size: '~200MB/min', use: 'Open format' },
  ],
}

export function FormatShowcase() {
  const [activeTab, setActiveTab] = useState<TabId>('mp4')

  return (
    <section className="py-24">
      <div className="container-main">
        <div className="mb-10">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-text-primary">
            Every format you need
          </h2>
          <p className="text-sm text-text-secondary mt-2">
            Choose from multiple video and audio formats with optimized presets.
          </p>
        </div>

        <div className="inline-flex gap-1 p-1 rounded-lg bg-bg-muted">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'px-4 py-2 text-sm font-medium rounded-md transition-colors',
                activeTab === tab.id
                  ? 'bg-bg-card text-text-primary shadow-sm'
                  : 'text-text-muted hover:text-text-secondary',
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-6 rounded-xl border border-border bg-bg-card mt-3">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: 'easeInOut' }}
            >
              {formatData[activeTab].map((row, i) => (
                <div
                  key={row.label}
                  className={cn(
                    'flex items-center justify-between py-3 px-4',
                    i < formatData[activeTab].length - 1 && 'border-b border-border',
                  )}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-text-primary min-w-[100px]">
                      {row.label}
                    </span>
                    <span className="text-xs font-mono text-text-muted">{row.size}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-text-secondary hidden sm:inline">{row.use}</span>
                    <Download className="w-3.5 h-3.5 text-text-muted" />
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
