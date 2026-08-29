import { useState, useEffect, useCallback } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Toaster, toast } from 'sonner'
import { Header } from '@/components/sections/Header'
import { Hero } from '@/components/sections/Hero'
import { SocialProof } from '@/components/sections/SocialProof'
import { FeaturesGrid } from '@/components/sections/FeaturesGrid'
import { HowItWorks } from '@/components/sections/HowItWorks'
import { FormatShowcase } from '@/components/sections/FormatShowcase'
import { FAQSection } from '@/components/sections/FAQ'
import { FinalCTA } from '@/components/sections/FinalCTA'
import { FooterSection } from '@/components/sections/Footer'
import { useVideoExtract } from '@/hooks/useVideoExtract'
import { useDownload } from '@/hooks/useDownload'
import type { ExtractErrorType } from '@/types'

const queryClient = new QueryClient()

function AppContent() {
  const [url, setUrl] = useState('')
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('tube-fetch-theme') || 'dark'
    }
    return 'dark'
  })

  const { mutate: extract, data: videoInfo, isPending, error, reset } = useVideoExtract()
  const { downloadState, startDownload, reset: resetDownload } = useDownload()

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('tube-fetch-theme', theme)
  }, [theme])

  const handleSubmit = useCallback(() => {
    if (!url.trim() || isPending) return
    reset()
    resetDownload()
    extract(url)
  }, [url, isPending, extract, reset, resetDownload])

  const handleDownload = useCallback((formatId: string) => {
    if (!videoInfo) return
    startDownload(videoInfo.id, formatId, url)
    toast.success('Download started', {
      description: 'Your file is being prepared.',
    })
  }, [videoInfo, url, startDownload])

  return (
    <div className="min-h-screen bg-bg-base text-text-primary transition-colors duration-200">
      <Header theme={theme} onToggleTheme={() => setTheme(t => t === 'dark' ? 'light' : 'dark')} />

      <main>
        <Hero />
        <SocialProof />
        <FeaturesGrid />
        <HowItWorks />
        <FormatShowcase />
        <FAQSection />
        <FinalCTA />
      </main>

      <FooterSection />

      <Toaster
        position="bottom-center"
        toastOptions={{
          style: {
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            color: 'var(--text-primary)',
          },
        }}
      />
    </div>
  )
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
    </QueryClientProvider>
  )
}

export default App
