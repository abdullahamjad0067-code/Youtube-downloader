import { Link, SlidersHorizontal, Download } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: Link,
    label: 'Paste URL',
    title: 'Paste a video link',
    description: 'Copy any video URL from YouTube, Vimeo, or hundreds of other supported sites and paste it into the input field.',
  },
  {
    number: '02',
    icon: SlidersHorizontal,
    label: 'Choose format',
    title: 'Pick your format',
    description: 'Select from MP4, MP3, WebM and quality options ranging from 4K to 128kbps audio. Customize to your needs.',
  },
  {
    number: '03',
    icon: Download,
    label: 'Download',
    title: 'Download instantly',
    description: 'Hit download and your file is processed server-side. No waiting, no bloatware — just your file ready to go.',
  },
]

export function HowItWorks() {
  return (
    <section className="py-24 border-y border-border bg-bg-elevated/50">
      <div className="container-main">
        <div className="mb-12 text-center">
          <p className="text-xs font-semibold tracking-widest text-primary uppercase">How it works</p>
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-text-primary mt-2">
            Three steps to your download
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0">
          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <div key={step.number} className="relative md:px-6">
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-16 left-[60%] w-[80%] h-px bg-border" />
                )}
                <div className="flex flex-col items-center text-center">
                  <span className="font-mono text-xs text-text-muted mb-2">{step.number}</span>
                  <div className="h-32 w-full rounded-lg bg-bg-card border border-border flex items-center justify-center mb-4">
                    <Icon className="h-8 w-8 text-text-muted" />
                  </div>
                  <h3 className="text-base font-semibold text-text-primary mb-1">{step.title}</h3>
                  <p className="text-sm text-text-secondary leading-relaxed max-w-xs">
                    {step.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
