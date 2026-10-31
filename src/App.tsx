import { Routes, Route } from "react-router-dom"
import { Suspense } from "react"
import { ThemeProvider } from "@/components/theme-provider"
import LayoutV2 from "@/components/layout/v2/layout-v2"
import HomeV2 from "@/pages/v2/home/home-v2"
import GraciasPage from "@/pages/v2/gracias/gracias-page"
import HomePage from "@/pages/home/home-page"
import ConsultoriaPage from "@/pages/consultoria/consultoria-page.tsx"
import { RadarLanding } from "@/pages/radar/radar-landing.tsx"
import PublicLayout from "@/components/layout/public-layout.tsx"
import RadarCompaniesPage from "@/pages/radar/radar-companies-landing.tsx"
// import ParaUniversidades from "@/pages/universities/para-universidades.tsx"

export function App() {
  return (
    <ThemeProvider defaultTheme="light" disableTransitionOnChange>
      <Suspense fallback={null}>
        <Routes>
          {/* Sitio nuevo, portado de docs/Prototipo Levely.html */}
          <Route element={<LayoutV2 />}>
            <Route path="/" element={<HomeV2 />} />
            <Route path="/gracias" element={<GraciasPage />} />
          </Route>

          {/* Vistas anteriores: siguen vivas, ya no son la entrada del sitio. */}
          <Route element={<PublicLayout />}>
            <Route path="/inicio-anterior" element={<HomePage />} />
            <Route path="/radar" element={<RadarLanding />} />
            <Route path="/radar-empresas" element={<RadarCompaniesPage />} />
            <Route path="/consultoria" element={<ConsultoriaPage />} />
          </Route>
        </Routes>
      </Suspense>
    </ThemeProvider>
  )
}

export default App
