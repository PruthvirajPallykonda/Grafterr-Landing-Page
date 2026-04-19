import useContent from './hooks/useContent'
import { fetchNavigation, fetchHeroContent, fetchFeaturesContent } from './services/api'
import Navbar from './components/sections/Navbar'
import HeroSection from './components/sections/HeroSection'
import FeaturesSection from './components/sections/FeaturesSection'

function App() {
  // Each section fetches its own data independently
  const nav = useContent(fetchNavigation)
  const hero = useContent(fetchHeroContent)
  const features = useContent(fetchFeaturesContent)

  return (
    <div>
      <Navbar
        navData={nav.data}
        loading={nav.loading}
        error={nav.error}
        retry={nav.retry}
      />

      <main>
        <HeroSection
          heroData={hero.data}
          loading={hero.loading}
          error={hero.error}
          retry={hero.retry}
        />

        <FeaturesSection
          featuresData={features.data}
          loading={features.loading}
          error={features.error}
          retry={features.retry}
        />
      </main>
    </div>
  )
}

export default App
