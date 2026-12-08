import { createLandingContent } from '../data/landing-content'
import { CompositionSection } from '../features/landing/composition-section'
import { CtaSection } from '../features/landing/cta-section'
import { HeroSection } from '../features/landing/hero-section'
import { PillarsSection } from '../features/landing/pillars-section'
import { PrimitivesShowcase } from '../features/landing/primitives-showcase'
import { RecommendedStackSection } from '../features/landing/recommended-stack-section'
import { ReleaseHighlightsSection } from '../features/landing/release-highlights-section'
import { StackSection } from '../features/landing/stack-section'
import { useLandingMotion } from '../features/shared/use-landing-motion'
import { useLocale } from '../locale-context'

interface LandingPageProps {
  onOpenComponents: () => void
  onNavigateToHash: (hash: string) => void
  onOpenDocs: () => void
}

export function LandingPage({ onNavigateToHash, onOpenComponents, onOpenDocs }: LandingPageProps) {
  const { language } = useLocale()
  const content = createLandingContent(language)
  useLandingMotion(language)

  return (
    <div className="flex min-h-full flex-1 flex-col gap-10 pb-24 w-full">
      <HeroSection metrics={content.metrics} onOpenComponents={onOpenComponents} onOpenDocs={onOpenDocs} />
      <div data-reveal>
        <ReleaseHighlightsSection highlights={content.releaseHighlights} onNavigateToHash={onNavigateToHash} />
      </div>
      <div data-reveal>
        <CompositionSection section={content.compositionSection} />
      </div>
      <div data-reveal>
        <PillarsSection pillars={content.pillars} />
      </div>
      <div data-reveal>
        <StackSection technicalSection={content.technicalSection} onOpenComponents={onOpenComponents} />
      </div>
      <div data-reveal>
        <PrimitivesShowcase />
      </div>
      <div data-reveal>
        <RecommendedStackSection setup={content.recommendedSetup} />
      </div>
      <div data-reveal>
        <CtaSection onOpenDocs={onOpenDocs} />
      </div>
    </div>
  )
}
