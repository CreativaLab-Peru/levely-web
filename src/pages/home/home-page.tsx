import { TestimoniosCarousel } from "@/components/testimonios"
import { LogosSection } from "@/components/logos-section"
import { AnalysisResultSection } from "@/components/analisys-result-section"
import { StepBuilderHero } from "@/components/steps-section"
import { ToolsSection } from "@/components/tools-section"
import { ScholarshipGrid } from "@/components/opportunities-section"
import { HeroSection } from "@/components/hero-section"
import { PageTransition } from "@/components/page-transition"
import { Seo } from "@/components/seo.tsx"

export default function HomePage() {
  return (
    <>
      <Seo
        title="Optimiza tu perfil para el mercado global"
        description="Plataforma de empleabilidad con IA. Mejora tu perfil y haz match con oportunidades laborales en minutos."
        path="/"
      />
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
    </>
  )
}
