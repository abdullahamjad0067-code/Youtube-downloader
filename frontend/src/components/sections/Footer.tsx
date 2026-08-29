import { ExternalLink } from 'lucide-react'
import { cn } from '@/lib/utils'

const productLinks = ['Features', 'Formats', 'API', 'Changelog']
const resourceLinks = ['Documentation', 'GitHub', 'Status', 'Community']
const companyLinks = ['Privacy', 'Terms', 'Contact', 'Blog']

function LinkColumn({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wider text-text-primary mb-4">{title}</p>
      <ul>
        {links.map((link) => (
          <li key={link}>
            <a
              href="#"
              className="text-sm text-text-muted hover:text-text-secondary transition-colors block mb-2.5"
            >
              {link}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function FooterSection() {
  return (
    <footer className="border-t border-border bg-bg-base pt-16 pb-8">
      <div className="container-main">
        <div className="grid md:grid-cols-[1.5fr_1fr_1fr_1fr] gap-10 pb-12">
          <div>
            <div className="flex items-center gap-1.5 mb-3">
              <img src="/main.png" alt="TubeFetch" className="h-14 w-14" />
              <p className="text-lg font-semibold tracking-tight">
                <span className="font-bold text-text-primary">tube</span>
                <span className="text-text-muted font-normal">Fetch</span>
              </p>
            </div>
            <p className="text-sm text-text-muted max-w-xs leading-relaxed">
              The fastest, most elegant YouTube downloader. Built with yt-dlp.
            </p>
            <div className="flex items-center gap-1.5 mt-4">
              <span className="w-1.5 h-1.5 rounded-full bg-success inline-block animate-pulse" />
              <span className="text-xs text-text-muted">All systems normal</span>
            </div>
            <div className="mt-4">
              <span className="text-xs text-text-muted inline-flex items-center gap-1">
                Built with yt-dlp &middot; Open source
                <ExternalLink className="w-3 h-3" />
              </span>
            </div>
          </div>

          <LinkColumn title="Product" links={productLinks} />
          <LinkColumn title="Resources" links={resourceLinks} />
          <LinkColumn title="Company" links={companyLinks} />
        </div>

        <div className="pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-text-muted">&copy; 2024 TubeFetch. All rights reserved.</p>

          <div className="flex items-center gap-4">
            <a href="#" aria-label="GitHub" className="text-text-muted hover:text-text-secondary transition-colors">
              <ExternalLink className="w-4 h-4" />
            </a>
            <a href="#" aria-label="Twitter" className="text-text-muted hover:text-text-secondary transition-colors">
              <ExternalLink className="w-4 h-4" />
            </a>
            <select
              className={cn(
                'text-xs bg-transparent border border-border rounded-md px-2 py-1 text-text-muted',
                'focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-border'
              )}
              defaultValue="en"
            >
              <option value="en">English</option>
            </select>
          </div>
        </div>
      </div>
    </footer>
  )
}
