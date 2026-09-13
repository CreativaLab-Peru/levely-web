import { Routes, Route } from "react-router-dom"
import { Suspense } from "react"
import { ThemeProvider } from "@/components/theme-provider"
import HomePage from "@/pages/home/home-page"
import { RadarLanding } from "@/pages/radar/radar-landing.tsx"
import PublicLayout from "@/components/layout/public-layout.tsx"

export function App() {
  return (
    <ThemeProvider defaultTheme="light" disableTransitionOnChange>
      <Suspense fallback={null}>
        <div className="bg-levely-light dark:bg-levely-dark fixed inset-0 -z-10 h-screen w-screen" />
      </Suspense>
      <Suspense fallback={null}>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/radar" element={<RadarLanding />} />
          </Route>
        </Routes>
      </Suspense>
    </ThemeProvider>
  )
}

export default App
