import { Routes, Route, Navigate } from "react-router-dom"
import { Suspense, lazy } from "react"
import { ThemeProvider } from "@/components/theme-provider"
import LayoutV2 from "@/components/layout/v2/layout-v2"
import LayoutMinimo from "@/components/layout/v2/layout-minimo"
import HomeV2 from "@/pages/v2/home/home-v2"
import GraciasPage from "@/pages/v2/gracias/gracias-page"

// Las vistas secundarias van en su propio chunk: la home es la puerta de
// entrada y no tiene por qué cargar el radar de /pro ni las legales.
const ProPage = lazy(() => import("@/pages/v2/pro/pro-page"))
const OportunidadesPage = lazy(
  () => import("@/pages/v2/oportunidades/oportunidades-page")
)
const OportunidadDetallePage = lazy(
  () => import("@/pages/v2/oportunidades/oportunidad-detalle-page")
)
const ComoVerificamosPage = lazy(
  () => import("@/pages/v2/como-verificamos/como-verificamos-page")
)
const UniversidadesPage = lazy(
  () => import("@/pages/v2/universidades/universidades-page")
)
const PatrociniosPage = lazy(
  () => import("@/pages/v2/patrocinios/patrocinios-page")
)
const BecasPage = lazy(() => import("@/pages/v2/becas/becas-page"))
const BecasPregradoPage = lazy(
  () => import("@/pages/v2/becas/becas-pregrado-page")
)
const BecasPosgradoPage = lazy(
  () => import("@/pages/v2/becas/becas-posgrado-page")
)
const MaestriasPage = lazy(() => import("@/pages/v2/maestrias/maestrias-page"))
const IntercambiosPage = lazy(
  () => import("@/pages/v2/intercambios/intercambios-page")
)
const GraciasProPage = lazy(() => import("@/pages/v2/gracias/gracias-pro-page"))
const ConfirmacionPage = lazy(
  () => import("@/pages/v2/confirmacion/confirmacion-page")
)
const PrivacidadPage = lazy(() => import("@/pages/v2/legales/privacidad-page"))
const TerminosPage = lazy(() => import("@/pages/v2/legales/terminos-page"))
const NoEncontradaPage = lazy(
  () => import("@/pages/v2/no-encontrada/no-encontrada-page")
)

export function App() {
  return (
    <ThemeProvider defaultTheme="light" disableTransitionOnChange>
      <Suspense fallback={null}>
        <Routes>
          {/* Sitio de Levely, portado de docs/Prototipo_Levely.html */}
          <Route element={<LayoutV2 />}>
            <Route path="/" element={<HomeV2 />} />
            <Route path="/oportunidades" element={<OportunidadesPage />} />
            <Route
              path="/oportunidades/:id"
              element={<OportunidadDetallePage />}
            />
            <Route path="/pro" element={<ProPage />} />
            <Route path="/como-verificamos" element={<ComoVerificamosPage />} />
            <Route path="/universidades" element={<UniversidadesPage />} />
            <Route path="/patrocinios" element={<PatrociniosPage />} />
            <Route path="/becas" element={<BecasPage />} />
            <Route path="/becas/pregrado" element={<BecasPregradoPage />} />
            <Route path="/becas/posgrado" element={<BecasPosgradoPage />} />
            <Route
              path="/maestrias-en-el-extranjero"
              element={<MaestriasPage />}
            />
            <Route path="/intercambios" element={<IntercambiosPage />} />
            <Route path="/gracias" element={<GraciasPage />} />
            <Route path="/gracias-pro" element={<GraciasProPage />} />
            <Route
              path="/politica-de-privacidad"
              element={<PrivacidadPage />}
            />
            <Route path="/terminos-y-condiciones" element={<TerminosPage />} />
            <Route path="*" element={<NoEncontradaPage />} />
          </Route>

          {/* Destino del correo de doble confirmación de Kit: sin menú ni
              "Suscríbete gratis", que ya no vienen al caso. */}
          <Route element={<LayoutMinimo />}>
            <Route path="/confirmacion" element={<ConfirmacionPage />} />
            {/* Alias por el typo con el que puede salir escrito el enlace. */}
            <Route
              path="/confirmcion"
              element={<Navigate to="/confirmacion" replace />}
            />
          </Route>
        </Routes>
      </Suspense>
    </ThemeProvider>
  )
}

export default App
