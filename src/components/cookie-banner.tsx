import { useEffect, useState } from "react"
import { useCookieStore } from "@/store/use-cookie-store"
import { Button } from "@/components/ui/button"
import { Cookie, X } from "lucide-react"

export default function CookieBanner() {
  const { hasAccepted, setAccepted } = useCookieStore()
  const [mounted, setMounted] = useState(false)
  const [visible, setVisible] = useState(false)
  const [shouldRender, setShouldRender] = useState(false)

  // Evita mostrarlo antes de que zustand-persist lea localStorage
  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (mounted && !hasAccepted) {
      setShouldRender(true)
      // pequeño delay para que la transición de entrada se dispare
      const id = requestAnimationFrame(() => setVisible(true))
      return () => cancelAnimationFrame(id)
    }
  }, [mounted, hasAccepted])

  const handleAccept = () => {
    setVisible(false)
    // espera a que termine la animación de salida antes de desmontar
    setTimeout(() => {
      setAccepted(true)
      setShouldRender(false)
    }, 300)
  }

  if (!mounted || !shouldRender) return null

  return (
    <div
      className={`fixed right-4 bottom-4 left-4 z-[100] transition-all duration-300 ease-out md:right-8 md:left-auto md:max-w-md ${
        visible ? "translate-y-0 opacity-100" : "translate-y-24 opacity-0"
      }`}
    >
      <div className="flex flex-col gap-4 rounded-2xl border border-border bg-background/95 p-6 shadow-2xl backdrop-blur-md">
        <div className="flex items-start gap-4">
          <div className="rounded-lg bg-primary/10 p-2">
            <Cookie className="h-6 w-6 text-primary" />
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-semibold">Preferencias de Cookies</h3>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              En <strong>Levely</strong> utilizamos cookies para mejorar tu
              experiencia, analizar el tráfico y personalizar el contenido de
              nuestra plataforma de IA.
            </p>
          </div>
          <button
            onClick={handleAccept}
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex justify-end gap-3">
          <Button
            variant="ghost"
            size="sm"
            className="text-xs"
            onClick={() => window.open("/politica-de-privacidad", "_blank")}
          >
            Leer más
          </Button>
          <Button size="sm" className="px-6 text-xs" onClick={handleAccept}>
            Aceptar todo
          </Button>
        </div>
      </div>
    </div>
  )
}
