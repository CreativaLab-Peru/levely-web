import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay } from "swiper/modules"
import "swiper/css"
import { Card } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonios = [
  {
    name: "Mónica Díaz",
    role: "Estudiante de Administración",
    text: "Levely me ayudó a estructurar mi CV de manera efectiva y a resaltar mis habilidades.",
    img: "/testimonios/Monica.png",
  },
  {
    name: "Brenda Mamani",
    role: "Estudiante de Arquitectura",
    text: "La IA de Levely transformó mis logros académicos en un CV profesional. Ahora tengo 3 ofertas de internship.",
    img: "/testimonios/Brenda.png",
  },
  {
    name: "Jhon Quispe",
    role: "Estudiante de Ingeniería Informática",
    text: "Levely me ayudó a conseguir más ofertas de trabajo al optimizar mi CV según las descripciones de las vacantes.",
    img: "/testimonios/Jhon.png",
  },
  {
    name: "Andy Huaman",
    role: "Data & Business Analyst",
    text: "Con Levely, pude crear un CV que realmente refleja mis habilidades técnicas y proyectos.",
    img: "/testimonios/Andy.png",
  },
  {
    name: "Aaron Orellana",
    role: "Experto Legal",
    text: "Las recomendaciones de IA son muy precisas. Encontré varias becas que ni sabía que existían y gané 1.",
    img: "/testimonios/Aaron.png",
  },
]

export function TestimoniosCarousel() {
  return (
    <section className="overflow-hidden bg-transparent px-4 py-20 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold sm:text-5xl">
            Lo que dicen nuestros usuarios
          </h2>
        </div>

        <Swiper
          modules={[Autoplay]}
          loop={true}
          centeredSlides={false}
          allowTouchMove={true}
          autoplay={{ delay: 3500, disableOnInteraction: true }}
          speed={700}
          breakpoints={{
            320: { slidesPerView: 1.05, spaceBetween: 12 },
            480: { slidesPerView: 1.3, spaceBetween: 14 },
            640: { slidesPerView: 1.6, spaceBetween: 16 },
            768: { slidesPerView: 1.8, spaceBetween: 20 },
            1024: { slidesPerView: 2.2, spaceBetween: 24 },
            1280: { slidesPerView: 3, spaceBetween: 30 },
          }}
          className="flex items-center"
        >
          {testimonios.map((t, i) => (
            <SwiperSlide
              key={i}
              className="w-full flex-shrink-0 sm:w-[420px] md:w-[440px] lg:w-[480px]"
            >
              <Card className="hover:shadow-glow flex min-h-[260px] flex-col justify-between bg-card p-6 shadow-card transition-all">
                <div>
                  <div className="mb-4 flex gap-1">
                    {[...Array(5)].map((_, j) => (
                      <Star
                        key={j}
                        className="h-4 w-4 fill-primary text-primary"
                      />
                    ))}
                  </div>
                  <p className="mb-4 text-sm text-muted-foreground">{t.text}</p>
                </div>

                <div className="mt-auto flex items-center gap-3">
                  <div className="relative h-10 w-10 overflow-hidden rounded-full">
                    <img
                      src={t.img}
                      alt={t.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </Card>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}
