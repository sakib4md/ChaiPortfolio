import AnnouncementBar from './components/layout/AnnouncementBar'
import DeveloperCards from './components/layout/DeveloperCards'
import SiteFooter from './components/layout/SiteFooter'
import SiteHeader from './components/layout/SiteHeader'
import BrewingSection from './components/sections/BrewingSection'
import HeroSection from './components/sections/HeroSection'
import QuoteStrip from './components/sections/QuoteStrip'
import QrCodeSection from './components/sections/QrCodeSection'
import StorySection from './components/sections/StorySection'
import TestimonialSection from './components/sections/TestimonialSection'
import TeaMenuSection from './components/sections/TeaMenuSection'
import VisitSection from './components/sections/VisitSection'
import './styles/App.css'

function App() {
  return (
    <>
      <div className="site-topbar">
        <AnnouncementBar />
        <SiteHeader />
      </div>
      <main>
        <HeroSection />
        <QuoteStrip />
        <TeaMenuSection />
        <StorySection />
        <BrewingSection />
        <TestimonialSection />
        <VisitSection />
        <DeveloperCards />
        <QrCodeSection />
      </main>
      <SiteFooter />
    </>
  )
}

export default App
