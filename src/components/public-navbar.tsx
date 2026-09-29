import * as React from "react"
import { Link, useLocation } from "react-router-dom"
import {
  Menu,
  X,
  User,
  ChevronDown,
  FileText,
  Mic2,
  Radar,
  BarChart3,
  Globe,
  Map,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/button-toggle-theme.tsx"

interface HeaderProps {
  authenticated?: boolean
}

const navItems = [
  { name: "Inicio", href: "/" },
  // { name: "Para universidades", href: "/universidades" },
  { name: "Radar", href: "/radar" },
  { name: "Consultoria", href: "/consultoria" },
]

const agentsItems = [
  {
    name: "Score de CV",
    href: "/herramientas/score",
    description: "71/100 por beca específica · mejoras exactas",
    icon: "BarChart3",
    badge: "Core",
  },
  {
    name: "Match de oportunidades",
    href: "/herramientas/match",
    description: "500+ becas y fellowships con % de compatibilidad",
    icon: "Globe",
  },
  {
    name: "Roadmap personalizado",
    href: "/herramientas/roadmap",
    description: "Plan exacto paso a paso hasta ganar",
    icon: "Map",
  },
]

const toolsItems = [
  {
    name: "CV Internacional",
    href: "/herramientas/cv-internacional",
    description: "Harvard · Europass en segundos · EN / ES",
    icon: "FileText",
  },
  {
    name: "Simulador de entrevistas",
    href: "/herramientas/entrevista",
    description: "Voz real · STAR + Learning · feedback instantáneo",
    icon: "Mic2",
  },
  {
    name: "Radar de oportunidades",
    href: "/herramientas/radar",
    description: "Embajadas y boletines internacionales en español",
    icon: "Radar",
    badge: "Nuevo",
  },
]

export default function PublicNavbar({ authenticated }: HeaderProps) {
  const { pathname } = useLocation()
  const [isOpen, setIsOpen] = React.useState(false)
  const [mobileToolsOpen, setMobileToolsOpen] = React.useState(false)

  return (
    <nav className="fixed top-0 right-0 left-0 z-50 border-b border-border backdrop-blur-lg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between lg:h-20">
          {/* Logo */}
          <Link to="/" className="relative h-30 w-20 lg:h-20 lg:w-30">
            <img
              src="/logo_light.png"
              alt="Levely"
              className="absolute inset-0 h-full w-full object-contain dark:hidden"
            />
            <img
              src="/logo_dark.png"
              alt="Levely dark"
              className="absolute inset-0 hidden h-full w-full object-contain dark:block"
            />
          </Link>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-1 lg:flex">
            {/* Herramientas Dropdown */}
            {/*<div className="group relative">*/}
            {/*  <button className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary/50 hover:text-foreground">*/}
            {/*    Herramientas*/}
            {/*    <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />*/}
            {/*  </button>*/}

            {/*  <div className="invisible absolute top-full left-0 z-50 mt-0 min-w-[20rem] rounded-lg border border-border bg-background opacity-0 shadow-lg transition-all duration-200 group-hover:visible group-hover:opacity-100">*/}
            {/*    <div className="space-y-4 p-3">*/}
            {/*      <div>*/}
            {/*        <div className="px-3 py-1.5 text-[10px] font-bold tracking-widest text-muted-foreground/60 uppercase">*/}
            {/*          Agentes IA*/}
            {/*        </div>*/}
            {/*        <div className="mt-1 space-y-1">*/}
            {/*          {agentsItems.map((tool, idx) => {*/}
            {/*            const IconComponent =*/}
            {/*              tool.icon === "BarChart3"*/}
            {/*                ? BarChart3*/}
            {/*                : tool.icon === "Globe"*/}
            {/*                  ? Globe*/}
            {/*                  : Map*/}
            {/*            return (*/}
            {/*              <Link*/}
            {/*                key={idx}*/}
            {/*                to={tool.href}*/}
            {/*                className="flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-secondary/50"*/}
            {/*              >*/}
            {/*                <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary">*/}
            {/*                  <IconComponent className="h-4 w-4" />*/}
            {/*                </div>*/}
            {/*                <div className="flex-1">*/}
            {/*                  <div className="flex items-center gap-2">*/}
            {/*                    <span className="text-sm font-medium text-foreground">*/}
            {/*                      {tool.name}*/}
            {/*                    </span>*/}
            {/*                    {tool.badge && (*/}
            {/*                      <span className="rounded-full bg-accent/20 px-2 py-0.5 text-[9px] font-semibold text-accent">*/}
            {/*                        {tool.badge}*/}
            {/*                      </span>*/}
            {/*                    )}*/}
            {/*                  </div>*/}
            {/*                  <p className="mt-1 text-xs leading-snug text-muted-foreground">*/}
            {/*                    {tool.description}*/}
            {/*                  </p>*/}
            {/*                </div>*/}
            {/*              </Link>*/}
            {/*            )*/}
            {/*          })}*/}
            {/*        </div>*/}
            {/*      </div>*/}

            {/*      <div className="mx-2 h-px bg-border/40" />*/}

            {/*      <div>*/}
            {/*        <div className="px-3 py-1.5 text-[10px] font-bold tracking-widest text-muted-foreground/60 uppercase">*/}
            {/*          Herramientas IA*/}
            {/*        </div>*/}
            {/*        <div className="mt-1 space-y-1">*/}
            {/*          {toolsItems.map((tool, idx) => {*/}
            {/*            const IconComponent =*/}
            {/*              tool.icon === "FileText"*/}
            {/*                ? FileText*/}
            {/*                : tool.icon === "Mic2"*/}
            {/*                  ? Mic2*/}
            {/*                  : Radar*/}
            {/*            return (*/}
            {/*              <Link*/}
            {/*                key={idx}*/}
            {/*                to={tool.href}*/}
            {/*                className="flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-secondary/50"*/}
            {/*              >*/}
            {/*                <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary">*/}
            {/*                  <IconComponent className="h-4 w-4" />*/}
            {/*                </div>*/}
            {/*                <div className="flex-1">*/}
            {/*                  <div className="flex items-center gap-2">*/}
            {/*                    <span className="text-sm font-medium text-foreground">*/}
            {/*                      {tool.name}*/}
            {/*                    </span>*/}
            {/*                    {tool.badge && (*/}
            {/*                      <span className="rounded-full bg-accent/20 px-2 py-0.5 text-[9px] font-semibold text-accent">*/}
            {/*                        {tool.badge}*/}
            {/*                      </span>*/}
            {/*                    )}*/}
            {/*                  </div>*/}
            {/*                  <p className="mt-1 text-xs leading-snug text-muted-foreground">*/}
            {/*                    {tool.description}*/}
            {/*                  </p>*/}
            {/*                </div>*/}
            {/*              </Link>*/}
            {/*            )*/}
            {/*          })}*/}
            {/*        </div>*/}
            {/*      </div>*/}
            {/*    </div>*/}
            {/*  </div>*/}
            {/*</div>*/}

            {navItems.map((item) => {
              const active = pathname === item.href
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`tracking-colors rounded-full px-4 py-2 text-sm font-medium ${
                    active
                      ? "bg-secondary text-foreground"
                      : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                  }`}
                >
                  {item.name}
                </Link>
              )
            })}
          </div>

          {/* Desktop CTA */}
          <div className="hidden items-center gap-3 lg:flex">
            <ThemeToggle className={"rounded-full p-5"} />

            {authenticated ? (
              <Link to="/dashboard">
                <Button
                  variant="ghost"
                  className="dark:text-primary-dark cursor-pointer border border-gray-300 text-primary dark:border-gray-700"
                >
                  <User className="mr-2 h-4 w-4" />
                  Ver mis CVs
                </Button>
              </Link>
            ) : (
              <>
                <Link to="/radar">
                  <Button className="cursor-pointer" variant="ghost" size="sm">
                    Iniciar sesión
                  </Button>
                </Link>

                <div className="relative">
                  <div className="group">
                    <Link to="/radar">
                      <Button
                        variant="default"
                        size="lg"
                        className="rounded-2xl p-5"
                      >
                        Empezar
                      </Button>
                    </Link>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <button
              onClick={() => setIsOpen((v) => !v)}
              className="rounded-lg p-2 transition-colors hover:bg-secondary"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU */}
      {isOpen && (
        <div className="space-y-3 border-t bg-background px-4 py-4 lg:hidden">
          <div>
            <button
              onClick={() => setMobileToolsOpen(!mobileToolsOpen)}
              className="flex w-full items-center justify-between rounded-lg px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
            >
              <span>Herramientas</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${mobileToolsOpen ? "rotate-180" : ""}`}
              />
            </button>

            {mobileToolsOpen && (
              <div className="mt-2 animate-in space-y-4 border-l border-border pl-2 duration-200 slide-in-from-top-2">
                <div>
                  <div className="px-4 py-1 text-xs font-bold tracking-widest text-muted-foreground/60 uppercase">
                    Agentes IA
                  </div>
                  <div className="mt-2 space-y-1">
                    {agentsItems.map((tool, idx) => {
                      const IconComponent =
                        tool.icon === "BarChart3"
                          ? BarChart3
                          : tool.icon === "Globe"
                            ? Globe
                            : Map
                      return (
                        <Link
                          key={idx}
                          to={tool.href}
                          onClick={() => setIsOpen(false)}
                          className="mx-2 flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-primary/10"
                        >
                          <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
                            <IconComponent className="h-4 w-4" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-medium text-foreground">
                                {tool.name}
                              </span>
                              {tool.badge && (
                                <span className="rounded-full bg-accent/20 px-2 py-0.5 text-[9px] font-semibold text-accent">
                                  {tool.badge}
                                </span>
                              )}
                            </div>
                            <p className="mt-1 text-xs leading-snug text-muted-foreground">
                              {tool.description}
                            </p>
                          </div>
                        </Link>
                      )
                    })}
                  </div>
                </div>

                <div className="mx-4 h-px bg-border/40" />

                <div>
                  <div className="px-4 py-1 text-xs font-bold tracking-widest text-muted-foreground/60 uppercase">
                    Herramientas IA
                  </div>
                  <div className="mt-2 space-y-1">
                    {toolsItems.map((tool, idx) => {
                      const IconComponent =
                        tool.icon === "FileText"
                          ? FileText
                          : tool.icon === "Mic2"
                            ? Mic2
                            : Radar
                      return (
                        <Link
                          key={idx}
                          to={tool.href}
                          onClick={() => setIsOpen(false)}
                          className="mx-2 flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-primary/10"
                        >
                          <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
                            <IconComponent className="h-4 w-4" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-medium text-foreground">
                                {tool.name}
                              </span>
                              {tool.badge && (
                                <span className="rounded-full bg-accent/20 px-2 py-0.5 text-[9px] font-semibold text-accent">
                                  {tool.badge}
                                </span>
                              )}
                            </div>
                            <p className="mt-1 text-xs leading-snug text-muted-foreground">
                              {tool.description}
                            </p>
                          </div>
                        </Link>
                      )
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Mobile navigation */}
          <div className="flex flex-col space-y-1 border-t pt-3">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => setIsOpen(false)}
                className={`block rounded-lg px-4 py-2 text-sm ${
                  pathname === item.href
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-primary/10 hover:text-primary"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          <div className="space-y-2 border-t pt-4">
            {authenticated ? (
              <Link to="/cv">
                <Button className="w-full" size="icon">
                  <User className="mr-2 h-4 w-4" />
                  Ver mis CVs
                </Button>
              </Link>
            ) : (
              <>
                <Link to="/radar">
                  <Button
                    variant="ghost"
                    className="dark:text-secondary-dark dark:hover:bg-secondary-dark/10 w-full text-muted-foreground hover:bg-primary/10"
                  >
                    Iniciar sesión
                  </Button>
                </Link>

                <div>
                  <Link to="/radar" className="w-full">
                    <Button variant="default" size="lg" className="w-full">
                      Empezar
                    </Button>
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}
