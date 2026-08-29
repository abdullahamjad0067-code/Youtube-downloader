import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion'
import { HelpCircle, AlertCircle, Music, DollarSign, Lock, Globe } from 'lucide-react'

const faqItems = [
  {
    icon: HelpCircle,
    question: 'Is TubeFetch free?',
    answer: 'Completely free. No tiers, no credits, no hidden charges. Just paste and download.',
  },
  {
    icon: AlertCircle,
    question: 'What quality can I download?',
    answer: 'Up to 4K (2160p) when available. Options scale down to 144p depending on the source.',
  },
  {
    icon: Music,
    question: 'Can I download just audio?',
    answer: 'Yes. Choose MP3, M4A, or AAC from the Audio tab after pasting your link.',
  },
  {
    icon: DollarSign,
    question: 'Is there a file size limit?',
    answer: 'Videos up to 2 hours and 10GB are supported through the web interface.',
  },
  {
    icon: Lock,
    question: 'Do you store my files?',
    answer: "Never. Everything streams directly to your browser. We don't store anything.",
  },
  {
    icon: Globe,
    question: 'What platforms are supported?',
    answer: 'YouTube, TikTok, Instagram, Twitter/X, Vimeo, SoundCloud, Twitch, and 50+ more via yt-dlp.',
  },
]

export function FAQSection() {
  return (
    <section className="py-24">
      <div className="container-main">
        <div className="grid md:grid-cols-[1fr_1.5fr] gap-12 items-start">
          <div>
            <p className="text-xs font-semibold tracking-widest text-primary uppercase mb-3">FAQ</p>
            <h2 className="text-2xl font-semibold tracking-tight text-text-primary mb-3">Got questions?</h2>
            <p className="text-sm text-text-secondary mb-6">Everything you need to know about TubeFetch.</p>
            <div className="border-t border-border my-6" />
            <p className="text-sm font-medium text-text-primary mb-1">Still have questions?</p>
            <p className="text-sm text-text-secondary mb-3">Reach out and we&apos;ll get back to you.</p>
            <a
              href="#"
              className="text-sm text-primary hover:text-primary-hover transition-colors inline-flex items-center gap-1"
            >
              Contact us &rarr;
            </a>
          </div>

            <div>
            <Accordion type="single" collapsible className="space-y-2">
              {faqItems.map((item) => {
                const Icon = item.icon
                return (
                  <AccordionItem
                    key={item.question}
                    value={item.question}
                    className="border border-border rounded-lg px-4 bg-bg-card overflow-hidden"
                  >
                    <AccordionTrigger className="text-sm font-medium text-text-primary py-3.5 gap-2">
                      <span className="inline-flex items-center justify-center w-5 h-5 rounded bg-bg-muted text-text-muted shrink-0">
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      <span className="text-left">{item.question}</span>
                    </AccordionTrigger>
                    <AccordionContent className="text-sm text-text-secondary leading-relaxed pb-4">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                )
              })}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  )
}
