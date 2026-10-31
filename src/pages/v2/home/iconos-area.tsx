/* Iconos de las áreas del explorador, tal como vienen del prototipo. */

const props = {
  viewBox: "0 0 24 24",
  className: "size-4",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const

export function IconoArtes() {
  return (
    <svg {...props}>
      <path d="M15.5 4.5c2.2-1.3 4.6-.6 4 1.6-.9 3.2-4.6 7-9.2 9.4L7.5 17l1.2-3c2-4.3 4.8-8.1 6.8-9.5Z" />
      <path d="M4 20c2.5-.3 4-1.2 4.5-3" />
    </svg>
  )
}

export function IconoCiencias() {
  return (
    <svg {...props}>
      <path d="M5 19c-1-7 3.5-13 14-14 .5 9.5-5 14.5-14 14Z" />
      <path d="M5 19c3.5-4.5 6.5-7 10-9" />
    </svg>
  )
}

export function IconoSociales() {
  return (
    <svg {...props}>
      <circle cx="8" cy="8" r="2.6" />
      <circle cx="16.5" cy="9.5" r="2.2" />
      <path d="M3.5 19c.6-3.2 2.5-5 4.5-5s3.9 1.8 4.5 5M13 19c.4-2.4 1.8-3.8 3.5-3.8s3.1 1.4 3.5 3.8" />
    </svg>
  )
}

export function IconoSalud() {
  return (
    <svg {...props}>
      <path d="M9.5 4h5v5.5H20v5h-5.5V20h-5v-5.5H4v-5h5.5Z" />
    </svg>
  )
}

export function IconoEconomia() {
  return (
    <svg {...props}>
      <rect x="3.5" y="7.5" width="17" height="12" rx="2" />
      <path d="M9 7.5V5.5h6v2M7 16l3.5-3.5 2.5 2 4-4" />
    </svg>
  )
}

export function IconoIngenieria() {
  return (
    <svg {...props}>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3.5v2.3M12 18.2v2.3M3.5 12h2.3M18.2 12h2.3M6 6l1.6 1.6M16.4 16.4 18 18M6 18l1.6-1.6M16.4 7.6 18 6" />
      <circle cx="12" cy="12" r="6.2" />
    </svg>
  )
}
