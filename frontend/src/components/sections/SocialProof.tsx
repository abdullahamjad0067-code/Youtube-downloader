import { useState } from 'react'

interface LogoProps {
  children: React.ReactNode
  label: string
}

function Logo({ children, label }: LogoProps) {
  return (
    <span className="inline-flex items-center gap-2 text-text-muted" title={label}>
      <span className="w-5 h-5 flex items-center justify-center">{children}</span>
      <span className="sr-only">{label}</span>
    </span>
  )
}

function YoutubeLogo() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  )
}

function TikTokLogo() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
    </svg>
  )
}

function InstagramLogo() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
    </svg>
  )
}

function XLogo() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

function VimeoLogo() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M23.977 6.416c-.105 2.338-1.739 5.543-4.894 9.609-3.268 4.247-6.026 6.37-8.29 6.37-1.409 0-2.578-1.294-3.553-3.881L5.322 11.4C4.603 8.816 3.834 7.522 3.01 7.522c-.179 0-.806.378-1.881 1.132L0 7.197c1.185-1.044 2.351-2.084 3.501-3.128C5.08 2.701 6.266 1.984 7.055 1.91c1.867-.18 3.016 1.1 3.447 3.838.465 2.953.789 4.789.971 5.507.539 2.45 1.131 3.674 1.776 3.674.502 0 1.256-.796 2.265-2.385 1.004-1.589 1.54-2.797 1.607-3.628.144-1.371-.395-2.061-1.614-2.061-.574 0-1.167.121-1.777.391 1.186-3.868 3.434-5.757 6.762-5.637 2.473.06 3.628 1.664 3.493 4.797l-.013.01z" />
    </svg>
  )
}

function SoundCloudLogo() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M1.175 12.225c-.166 0-.312.14-.312.308v4.108c0 .168.146.307.312.307.169 0 .313-.139.313-.307v-4.108a.31.31 0 0 0-.313-.308zm2.396-1.052c-.168 0-.312.14-.312.31v5.152c0 .168.144.307.312.307.169 0 .313-.139.313-.307V11.48a.313.313 0 0 0-.313-.307zm2.396-.211c-.168 0-.312.14-.312.308v5.368c0 .168.144.307.312.307.169 0 .313-.139.313-.307v-5.368a.31.31 0 0 0-.313-.308zm2.396-.105c-.168 0-.312.14-.312.308v5.472c0 .168.144.308.312.308.169 0 .313-.14.313-.308v-5.472a.31.31 0 0 0-.313-.308zm2.396-.526c-.168 0-.312.14-.312.308v5.998c0 .168.144.308.312.308.169 0 .313-.14.313-.308v-5.998a.313.313 0 0 0-.313-.308zm2.396-1.366c-.168 0-.312.14-.312.308v7.36c0 .168.144.308.312.308.169 0 .313-.14.313-.308v-7.36a.31.31 0 0 0-.313-.308zm2.448 2.281c-.168 0-.312.14-.312.308v5.076c0 .168.144.308.312.308.169 0 .313-.14.313-.308v-5.076a.31.31 0 0 0-.313-.308zm5.373-1.013c-.164 0-.304.132-.31.296-.004.082-.004.164-.004.248v5.464c0 .416.336.756.75.756h1.677c.775 0 1.465-.57 1.53-1.342.008-.104.012-.208.012-.313 0-.828-.672-1.5-1.5-1.5-.093 0-.184.012-.275.028-.04-.464-.416-.832-.886-.832h-.377c-.469 0-.849-.38-.849-.848v-.278c0-.413-.336-.748-.75-.748h-.018z" />
    </svg>
  )
}

function TwitchLogo() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714Z" />
    </svg>
  )
}

const platforms = [
  { name: 'YouTube', logo: YoutubeLogo },
  { name: 'TikTok', logo: TikTokLogo },
  { name: 'Instagram', logo: InstagramLogo },
  { name: 'Twitter/X', logo: XLogo },
  { name: 'Vimeo', logo: VimeoLogo },
  { name: 'SoundCloud', logo: SoundCloudLogo },
  { name: 'Twitch', logo: TwitchLogo },
]

export function SocialProof() {
  const [isPaused, setIsPaused] = useState(false)

  const items = platforms.map((p, i) => (
    <span key={p.name} className="inline-flex items-center gap-3 whitespace-nowrap">
      <Logo label={p.name}>
        <p.logo />
      </Logo>
      <span className="text-sm text-text-muted font-medium">{p.name}</span>
      {i < platforms.length - 1 && (
        <span className="w-1 h-1 rounded-full bg-border mx-3" />
      )}
    </span>
  ))

  return (
    <section
      className="py-8 border-y border-border overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="container-main">
        <p className="text-xs font-semibold tracking-widest text-text-muted uppercase mb-5 text-center">
          Works with
        </p>
        <div
          className="flex items-center"
          style={{
            animation: `marquee 30s linear infinite`,
            animationPlayState: isPaused ? 'paused' : 'running',
          }}
        >
          {items}
          <span className="mx-3" />
          {items}
        </div>
      </div>
    </section>
  )
}
