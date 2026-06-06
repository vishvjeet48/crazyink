import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { HeroSection } from "@/components/sections/HeroSection"
import { SleeveJourneySection } from "@/components/sections/SleeveJourneySection"
import { GallerySection } from "@/components/sections/GallerySection"
import { ReviewsSection } from "@/components/sections/ReviewsSection"
import { ArtistsSection } from "@/components/sections/ArtistsSection"
import { BookingSection } from "@/components/sections/BookingSection"
import { ContactSection } from "@/components/sections/ContactSection"

function App() {
  return (
    <div className="relative min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <SleeveJourneySection />
        <GallerySection />
        <ReviewsSection />
        <ArtistsSection />
        <BookingSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
