import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { LightboxProvider } from './components/Lightbox'
import { useReveal } from './components/useReveal'
import { Hero } from './sections/Hero'
import { Problem } from './sections/Problem'
import { SpaceFlow } from './sections/SpaceFlow'
import { PickupWall } from './sections/PickupWall'
import { QuickShelf } from './sections/QuickShelf'
import { Impact } from './sections/Impact'

export default function App() {
  useReveal()

  return (
    <LightboxProvider>
      <a className="skip-link" href="#main">
        본문으로 건너뛰기
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Problem />
        <SpaceFlow />
        <PickupWall />
        <QuickShelf />
        <Impact />
      </main>
      <Footer />
    </LightboxProvider>
  )
}
