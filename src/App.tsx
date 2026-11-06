import { Routes, Route } from "react-router-dom"
import { Suspense } from "react"
import { ThemeProvider } from "@/components/theme-provider"
import LayoutV2 from "@/components/layout/v2/layout-v2"
import HomeV2 from "@/pages/v2/home/home-v2"
import GraciasPage from "@/pages/v2/gracias/gracias-page"
import HomePage from "@/pages/home/home-page"
import LayoutCreativaLab from "@/components/layout/creativalab/layout-creativalab"
import EstudioPage from "@/pages/creativalab/estudio/estudio-page"
import StartupPage from "@/pages/creativalab/startup/startup-page"
import PrivacidadCreativaLab from "@/pages/creativalab/privacidad/privacidad-page"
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

          {/* CreativaLab: el estudio tiene cáscara propia — cabecera, pie y
              tema no se comparten con el sitio de Levely. */}
          <Route element={<LayoutCreativaLab />}>
            <Route path="/consultoria" element={<EstudioPage />} />
            <Route path="/consultoria-startup" element={<StartupPage />} />
            <Route
              path="/consultoria/privacidad"
              element={<PrivacidadCreativaLab />}
            />
          </Route>

          {/* Vistas anteriores: siguen vivas, ya no son la entrada del sitio. */}
          <Route element={<PublicLayout />}>
            <Route path="/inicio-anterior" element={<HomePage />} />
            <Route path="/radar" element={<RadarLanding />} />
            <Route path="/radar-empresas" element={<RadarCompaniesPage />} />
          </Route>
        </Routes>
      </Suspense>
    </ThemeProvider>
  )
}

export default App
