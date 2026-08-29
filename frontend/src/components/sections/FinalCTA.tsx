import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

export function FinalCTA() {
  return (
    <section className="py-24">
      <div className="container-main">
        <div className="relative rounded-2xl bg-bg-elevated border border-border p-10 md:p-16 text-center overflow-hidden">
          <div
            className="absolute inset-0 opacity-[0.03] pointer-events-none"
            style={{
              backgroundImage:
                'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")',
            }}
          />

          <div className="relative z-10">
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-text-primary mb-3">
              Start downloading in 3 seconds
            </h2>
            <p className="text-sm text-text-secondary mb-6 max-w-md mx-auto">
              No signup. No ads. No limits. Just paste a URL and go.
            </p>

            <div className="flex items-center gap-2 max-w-lg mx-auto">
              <input
                type="text"
                placeholder="Paste a video link..."
                className={cn(
                  'flex-1 h-12 rounded-full border border-border bg-bg-card px-5 text-sm text-text-primary',
                  'placeholder:text-text-muted',
                  'focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-border',
                  'transition-colors'
                )}
              />
              <button
                className={cn(
                  'h-12 px-6 rounded-full bg-primary text-white text-sm font-medium',
                  'hover:bg-primary-hover transition-colors',
                  'inline-flex items-center gap-2 shrink-0'
                )}
              >
                Download
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-text-muted mt-4">Free forever &middot; No credit card needed</p>
          </div>
        </div>
      </div>
    </section>
  )
}
