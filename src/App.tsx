import { Routes, Route } from "react-router-dom"
import { Suspense } from "react"
import { ThemeProvider } from "@/components/theme-provider"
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
        <div className="bg-levely-light fixed inset-0 -z-10 h-screen w-screen dark:bg-levely-dark" />
      </Suspense>
      <Suspense fallback={null}>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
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
