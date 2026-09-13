import { Sparkles, ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative flex min-h-[90vh] items-center overflow-hidden">
      {/* Background images for light and dark mode */}
      <div className="absolute inset-0">
        <img
          src="/hero/hero_light.png"
          alt="Hero Background Dark"
          className="absolute inset-0 h-full w-full object-cover opacity-100 transition-opacity duration-500 dark:opacity-0"
        />
        <img
          src="/hero/hero_black_3.png"
          alt="Hero Background Light"
          className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 dark:opacity-100"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 sm:px-10 lg:px-8">
        <div className="flex flex-col items-center py-20 text-center sm:py-28 lg:py-36">
          {/* Badge */}
          <div className="animate-fade-up mb-8 inline-flex items-center gap-2 rounded-full border border-[0.5px] border-white/10 px-4 py-2 backdrop-blur-sm dark:border-[#1b292d]/10">
            <Sparkles className="h-4 w-4 text-[#1b292d] dark:text-gray-200" />
            <span className="text-sm font-medium text-[#1b292d] dark:text-gray-200">
              Tu copiloto de carrera con IA
            </span>
          </div>

          {/* Headline */}
          <h1 className="animate-fade-up max-w-4xl text-6xl leading-[1.1] font-bold font-extrabold tracking-tight text-balance text-[#1b292d] sm:text-5xl lg:text-6xl xl:text-7xl dark:text-gray-200">
            ¿Qué tan listo está tu perfil para {" "}
            <span className="relative inline-flex h-[1.2em] overflow-hidden align-top text-primary">
              el mundo?
            </span>
          </h1>

          <div className="py-10">
            <p className="text-center text-lg text-muted-foreground sm:text-xl">
              Levely reúne
              <span className="text-[#1b292d] dark:text-gray-200">
                agentes de IA
              </span>{" "}
              para perfeccionar tu búsqueda de oportunidades.
            </p>
            <p className="text-center text-lg text-muted-foreground sm:text-xl">
              Descubre nuevas{" "}
              <span className="text-[#1b292d] dark:text-gray-200">
                oportunidades
              </span>{" "}
              y aumenta tu{" "}
              <span className="text-[#1b292d] dark:text-gray-200">score</span> —
              todo en un solo lugar.
            </p>
          </div>

          {/* CTA */}
          <div
            className="animate-fade-up mt-10"
            style={{ animationDelay: "0.3s" }}
          >
            <Button
              variant="default"
              size="xl"
              className="cursor-pointer rounded-2xl"
            >
              <Link
                to="/onboarding/talents"
                className={"flex items-center gap-2"}
              >
                Veamos el radar
                <ArrowRight className="ml-1 h-5 w-5" />
              </Link>
            </Button>

            <span className="mt-2 block text-sm text-muted-foreground">
              Sin tarjeta, siempre gratis
            </span>
          </div>

          {/* Social proof */}
          <div
            className="animate-fade-up mt-16 flex flex-col items-center gap-6 text-sm text-muted-foreground sm:flex-row"
            style={{ animationDelay: "0.4s" }}
          >
            <div className="flex -space-x-2">
              {[
                "/testimonios/Andy.png",
                "/testimonios/Monica.png",
                "/testimonios/Jhon.png",
                "/testimonios/Aaron.png",
                "/testimonios/Brenda.png",
              ].map((src, i) => (
                <div
                  key={i}
                  className="fadeUp flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border-2 border-background bg-gradient-to-br from-accent/20 to-accent/40"
                >
                  <img
                    src={src}
                    alt={`Avatar ${i + 1}`}
                    width={40}
                    height={40}
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
            <p>
              <span className="font-semibold text-[#1b292d] dark:text-gray-200">
                +500
              </span>{" "}
              profesionales ya optimizaron su perfil
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
