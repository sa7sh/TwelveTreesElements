import { ClosingChapterSection } from '../components/sections/ClosingChapterSection'
import { CommercialFeatureSection } from '../components/sections/CommercialFeatureSection'
import { CraftMaterialsSection } from '../components/sections/CraftMaterialsSection'
import { HeroOpeningSection } from '../components/sections/HeroOpeningSection'
import { PhilosophyPauseSection } from '../components/sections/PhilosophyPauseSection'
import { ProcessNarrativeSection } from '../components/sections/ProcessNarrativeSection'
import { ResidentialFeatureSection } from '../components/sections/ResidentialFeatureSection'
import { ServicesEditorialSection } from '../components/sections/ServicesEditorialSection'
import { WhyTwelveTreesSection } from '../components/sections/WhyTwelveTreesSection'
import { EditorialPause } from '../components/common/EditorialPause'
import { useHashScroll } from '../hooks/useHashScroll'

export function HomePage() {
  useHashScroll()

  return (
    <main id="main">
      <HeroOpeningSection />
      <PhilosophyPauseSection />
      <EditorialPause quote="Material is not decoration — it is how a room remembers." />
      <ResidentialFeatureSection />
      <CraftMaterialsSection />
      <EditorialPause quote="Light first. Then the junction. Then the quiet that follows." />
      <CommercialFeatureSection />
      <ProcessNarrativeSection />
      <ServicesEditorialSection />
      <WhyTwelveTreesSection />
      <ClosingChapterSection />
    </main>
  )
}
