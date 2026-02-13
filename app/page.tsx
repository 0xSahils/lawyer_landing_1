import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { VideoSection } from "@/components/video-section"
import { PracticeAreas } from "@/components/practice-areas"
import { AchievementsSection } from "@/components/achievements-section"
import { NotableCases } from "@/components/notable-cases"
import { TestimonialsSection } from "@/components/testimonials-section"
import { ConsultationSection } from "@/components/consultation-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <VideoSection />
      <PracticeAreas />
      <AchievementsSection />
      <NotableCases />
      <TestimonialsSection />
      <ConsultationSection />
      <Footer />
    </main>
  )
}
