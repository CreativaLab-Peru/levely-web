import { TestimoniosCarousel } from "@/components/testimonios"
import { LogosSection } from "@/components/logos-section"
import { AnalysisResultSection } from "@/components/analisys-result-section"
import { StepBuilderHero } from "@/components/steps-section"
import { ToolsSection } from "@/components/tools-section"
import { ScholarshipGrid } from "@/components/opportunities-section"
import { HeroSection } from "@/components/hero-section"
import { PageTransition } from "@/components/page-transition"

export default function HomePage() {
  return (
    <PageTransition>
      <div className="space-y-24 pb-24">
        <HeroSection />
        <LogosSection />
        <AnalysisResultSection />
        <StepBuilderHero />
        <ToolsSection />
        <ScholarshipGrid />
        <TestimoniosCarousel />
      </div>
    </PageTransition>
  )
}
