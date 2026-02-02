import { Suspense, lazy } from 'react'
import NavBar from './components/navbar.jsx'
import Hero from './components/hero.jsx'

// Lazy loaded components
const Features = lazy(() => import('./components/features.jsx'))
const TechStack = lazy(() => import('./components/techstack.jsx'))
const HowItWorks = lazy(() => import('./components/howitworks.jsx'))
const Vision = lazy(() => import('./components/vision.jsx'))
const Footer = lazy(() => import('./components/footer.jsx'))

const LoadingFallback = () => (
  <div className="section-loader">
    <div className="loader-bar"></div>
    <p>SYNCHRONIZING SECURE DATA...</p>
  </div>
)

const App = () => {
  return (
    <main>
      <NavBar />
      <Hero />
      <Suspense fallback={<LoadingFallback />}>
        <Features />
        <TechStack />
        <HowItWorks />
        <Vision />
        <Footer />
      </Suspense>
    </main>
  )
}

export default App;
