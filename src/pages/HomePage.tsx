import { ClosingChapterSection } from '../components/sections/ClosingChapterSection'
import { FeaturedWorkSection } from '../components/sections/FeaturedWorkSection'
import { HeroOpeningSection } from '../components/sections/HeroOpeningSection'
import { JournalPreviewSection } from '../components/sections/JournalPreviewSection'
import { PhilosophyPauseSection } from '../components/sections/PhilosophyPauseSection'
import { ProcessNarrativeSection } from '../components/sections/ProcessNarrativeSection'
import { ServicesEditorialSection } from '../components/sections/ServicesEditorialSection'
import { WhyTwelveTreesSection } from '../components/sections/WhyTwelveTreesSection'
import { useHashScroll } from '../hooks/useHashScroll'

export function HomePage() {
  useHashScroll()

  return (
    <main id="main">
      <HeroOpeningSection />
      <PhilosophyPauseSection />
      <ServicesEditorialSection />
      <FeaturedWorkSection />
      <ProcessNarrativeSection />
      <WhyTwelveTreesSection />
      <JournalPreviewSection />
      <ClosingChapterSection />
    </main>
  )
}
