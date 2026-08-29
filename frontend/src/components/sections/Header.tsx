import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Sun, Moon, Menu, X, ExternalLink } from 'lucide-react'

interface HeaderProps {
  theme: string
  onToggleTheme: () => void
}

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Features', href: '#features' },
  { label: 'Formats', href: '#formats' },
  { label: 'FAQ', href: '#faq' },
]

export function Header({ theme, onToggleTheme }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-14 bg-bg-base border-b border-border">
      <div className="container-main h-full flex items-center justify-between">
        <a href="#" className="flex items-center gap-1.5">
          <img src="/main.png" alt="TubeFetch" className="h-14 w-14 mt-0.5" />
          <span className="text-lg font-semibold text-text-primary">tube</span>
          <span className="text-lg font-normal text-text-muted">Fetch</span>
        </a>

        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-text-secondary hover:text-text-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={onToggleTheme}>
            <div className="relative h-4 w-4">
              <Sun
                className={`absolute inset-0 h-4 w-4 transition-all duration-300 ${
                  theme === 'dark'
                    ? 'opacity-100 rotate-0 scale-100'
                    : 'opacity-0 rotate-90 scale-75'
                }`}
              />
              <Moon
                className={`absolute inset-0 h-4 w-4 transition-all duration-300 ${
                  theme === 'light'
                    ? 'opacity-100 rotate-0 scale-100'
                    : 'opacity-0 -rotate-90 scale-75'
                }`}
              />
            </div>
          </Button>

          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex"
          >
            <Button variant="ghost" size="sm" className="gap-1.5">
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Star on GitHub</span>
            </Button>
          </a>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </Button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden border-t border-border bg-bg-elevated/95 backdrop-blur-lg">
          <nav className="container-main py-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-text-secondary hover:text-text-primary transition-colors py-1"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
