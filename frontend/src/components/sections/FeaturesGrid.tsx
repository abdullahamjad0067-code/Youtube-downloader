import { FileText, List, Tag, Zap, Layers } from 'lucide-react'

const cards = [
  {
    icon: FileText,
    title: 'Auto-subtitle extraction',
    description: 'Downloads subtitles in SRT, VTT, or TXT. Auto-detects available languages.',
  },
  {
    icon: List,
    title: 'Batch playlist download',
    description: 'Queue entire playlists. Process them sequentially or in parallel.',
  },
  {
    icon: Tag,
    title: 'Metadata preservation',
    description: 'Keeps ID3 tags, thumbnails, descriptions, and chapter markers intact.',
  },
  {
    icon: Zap,
    title: 'yt-dlp powered',
    description: 'Built on the most active open-source download engine. 100+ site support.',
  },
]

function SmallCard({ icon: Icon, title, description }: { icon: React.ElementType; title: string; description: string }) {
  return (
    <div className="rounded-xl border border-border bg-bg-card p-5 hover:bg-bg-elevated transition-colors flex flex-col">
      <div className="w-8 h-8 rounded-lg bg-primary-light flex items-center justify-center mb-3">
        <Icon className="h-4 w-4 text-primary" />
      </div>
      <h3 className="text-sm font-semibold text-text-primary mb-1">{title}</h3>
      <p className="text-sm text-text-secondary leading-relaxed">{description}</p>
    </div>
  )
}

export function FeaturesGrid() {
  return (
    <section className="py-24 md:py-32">
      <div className="container-main">
        <div className="mb-12">
          <p className="text-xs font-semibold tracking-widest text-primary uppercase">Features</p>
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-text-primary mt-2">
            Everything you&apos;d expect from a modern downloader
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 auto-rows-min">
          <div className="md:col-span-2 rounded-xl border border-border bg-bg-card p-5 md:p-6 hover:bg-bg-elevated transition-colors flex flex-col">
            <div className="w-8 h-8 rounded-lg bg-primary-light flex items-center justify-center mb-3">
              <Layers className="h-4 w-4 text-primary" />
            </div>
            <h3 className="text-sm font-semibold text-text-primary mb-1">Chapter-aware downloading</h3>
            <p className="text-sm text-text-secondary leading-relaxed mb-4">
              TubeFetch automatically detects video chapters and lets you download specific segments. No more trimming after the fact.
            </p>

            <div className="relative w-full h-8 rounded-md bg-bg-muted overflow-hidden mb-3">
              <div className="absolute inset-0 flex items-center px-2">
                <div className="h-1.5 w-full rounded-full bg-bg-elevated relative overflow-hidden">
                  <div className="h-full w-3/5 rounded-full bg-primary/40 relative">
                    <span className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-primary" />
                  </div>
                  <span className="absolute top-1/2 left-1/4 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-text-muted/50" />
                  <span className="absolute top-1/2 left-2/4 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-text-muted/50" />
                  <span className="absolute top-1/2 left-3/4 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-text-muted/50" />
                </div>
              </div>
            </div>

            <a
              href="#"
              className="text-xs font-medium text-primary hover:text-primary-hover transition-colors mt-auto"
            >
              Learn more &rarr;
            </a>
          </div>

          <SmallCard {...cards[0]} />

          {cards.slice(1).map((card) => (
            <SmallCard key={card.title} {...card} />
          ))}
        </div>
      </div>
    </section>
  )
}
