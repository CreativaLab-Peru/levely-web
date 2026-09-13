import { Outlet } from "react-router-dom"
import Footer from "@/components/footer"
import PublicNavbar from "@/components/public-navbar"
import CookieBanner from "@/components/cookie-banner"

export default function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <PublicNavbar />
      <main className="flex-1 pt-16 lg:pt-20">
        <Outlet />
      </main>
      <div>
        <Footer />
      </div>

      {/* El banner se renderiza al final para que el z-index sea efectivo */}
      <div>
        <CookieBanner />
      </div>
    </div>
  )
}
