import type { CSSProperties } from 'react'
import { ArrowRight, BookText } from 'lucide-react'

import { useLocale } from '../../locale-context'
import { Button, Card, GlassPanel, Tag } from '../../lib'
import { AuralithMark } from '../shared/auralith-mark'

const staggerStyle = (index: number) => ({ '--i': index }) as CSSProperties

interface HeroSectionProps {
  metrics: ReadonlyArray<{ value: string; label: string }>
  onOpenComponents: () => void
  onOpenDocs: () => void
}

export function HeroSection({ metrics, onOpenComponents, onOpenDocs }: HeroSectionProps) {
  const { strings } = useLocale()

  return (
    <GlassPanel className="relative flex min-h-[360px] w-full flex-col items-center justify-center overflow-hidden border border-[color:var(--card-border)] bg-[color:var(--surface-panel-1)] p-0 text-center shadow-[0_8px_40px_rgba(0,0,0,0.12)]">
      <div className="glow-breathe absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_50%_0%,rgba(111,224,255,0.08)_0%,transparent_72%)] pointer-events-none" />
      <div aria-hidden="true" className="glow-breathe pointer-events-none absolute -bottom-24 left-1/2 h-56 w-[70%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,var(--accent-shadow),transparent)] blur-2xl" />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center p-3 py-10 sm:py-12">
        <Tag className="hero-stagger mb-4 whitespace-nowrap border-[rgba(111,224,255,0.2)] bg-[rgba(111,224,255,0.05)] text-[color:var(--accent-line)]">
          {strings.landing.heroEyebrow}
        </Tag>
        <div className="w-full max-w-5xl">
          <div className="flex flex-col items-center gap-4 md:flex-row md:items-center md:justify-center md:gap-8">
            <div className="hero-stagger flex w-full max-w-[300px] flex-col items-center" style={staggerStyle(1)}>
              <div className="float-soft relative">
                <div aria-hidden="true" className="glow-breathe pointer-events-none absolute -inset-6 rounded-full bg-[radial-gradient(closest-side,var(--accent-shadow),transparent)] blur-xl" />
                <div className="spotlight-card relative flex aspect-square w-[180px] items-center justify-center overflow-hidden rounded-[28px] border border-[color:var(--panel-border)] bg-[var(--card-bg)] shadow-[var(--card-shadow-elevated),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-[18px] sm:w-[220px]">
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_80%,color-mix(in_srgb,var(--mark-start)_16%,transparent),transparent_55%),radial-gradient(circle_at_75%_20%,color-mix(in_srgb,var(--mark-end)_18%,transparent),transparent_55%)]" />
                  <AuralithMark className="relative drop-shadow-[0_0_18px_var(--accent-shadow)]" size="64%" title="Auralith UI" />
                </div>
              </div>
              <p className="mt-5 whitespace-nowrap text-center font-[Space_Grotesk,Trebuchet_MS,sans-serif] text-[2.6rem] font-bold leading-none tracking-[-0.03em] text-[color:var(--text-main)] sm:text-[3rem]">
                Auralith <span className="bg-[linear-gradient(90deg,var(--mark-start),var(--mark-mid)_50%,var(--mark-end))] bg-clip-text text-transparent">UI</span>
              </p>
            </div>

            <div className="max-w-3xl text-center md:text-left">
              <h1 aria-label={strings.landing.heroTitle} className="font-[Space_Grotesk,Trebuchet_MS,sans-serif] text-[clamp(2rem,5vw,3.5rem)] font-bold leading-[1.05] tracking-[-0.04em] text-[color:var(--text-main)] drop-shadow-sm">
                {strings.landing.heroTitle.split(' ').map((word, index) => (
                  <span key={`${word}-${index}`} aria-hidden="true">
                    <span className="hero-word" style={staggerStyle(index)}>{word}</span>{' '}
                  </span>
                ))}
              </h1>
              <p className="hero-stagger mt-4 text-[1.05rem] leading-7 text-[color:var(--text-soft)] sm:text-[1.1rem]" style={staggerStyle(4)}>
                {strings.landing.heroDescription}
              </p>
            </div>
          </div>
        </div>

        <div className="hero-stagger mt-6 flex flex-wrap items-center justify-center gap-2" style={staggerStyle(5)}>
          <Button onClick={onOpenComponents} className="btn-shine px-4 py-2 text-[0.9rem] shadow-lg shadow-[rgba(111,224,255,0.2)]">
            {strings.landing.viewComponents}
            <ArrowRight size={16} />
          </Button>
          <Button variant="secondary" onClick={onOpenDocs} className="btn-shine px-4 py-2 text-[0.9rem]">
            {strings.landing.readFoundations}
            <BookText size={14} />
          </Button>
        </div>

        <div className="hero-stagger mt-8 grid w-full max-w-3xl gap-2 sm:grid-cols-3" style={staggerStyle(6)}>
          {metrics.map((item) => (
            <Card key={item.label} className="spotlight-card relative overflow-hidden border-[color:var(--card-border)] bg-[rgba(0,0,0,0.12)] p-3 text-center" variant="subtle">
              <div className="relative z-10">
                <p className="font-[Space_Grotesk,Trebuchet_MS,sans-serif] text-[1.6rem] font-bold tracking-[-0.05em] text-[color:var(--text-main)]">
                  {item.value}
                </p>
                <p className="mt-1 font-[IBM_Plex_Mono,monospace] uppercase tracking-[0.12em] text-[0.65rem] text-[color:var(--accent-soft)]">
                  {item.label}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </GlassPanel>
  )
}
