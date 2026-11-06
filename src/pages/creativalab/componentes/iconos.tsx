/** Los cuatro iconos del prototipo, en SVG y sin librería: trazo de 1.6 y
 *  remate cuadrado. El `.ico` se mueve en el hover de los botones. */

export function IconoDiagonal({ size = 16 }: { size?: number }) {
  return (
    <svg
      className="ico"
      viewBox="0 0 20 20"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M5 15 15 5M7 5h8v8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="square"
      />
    </svg>
  )
}

/** Cruz que gira a "−" cuando el panel está abierto (lo hace el CSS). */
export function IconoMas({ size = 14 }: { size?: number }) {
  return (
    <svg
      className="ico ico--plus"
      viewBox="0 0 20 20"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M10 3v14M3 10h14"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  )
}

export function IconoPin({ size = 18 }: { size?: number }) {
  return (
    <svg
      className="ico"
      viewBox="0 0 20 20"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M10 18s6-5.2 6-9.4A6 6 0 0 0 4 8.6C4 12.8 10 18 10 18Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle
        cx="10"
        cy="8.4"
        r="2.1"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  )
}

/** Glifo de WhatsApp, relleno para que se lea dentro del botón naranja. */
export function IconoWhatsApp({ size = 18 }: { size?: number }) {
  return (
    <svg
      className="ico"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="currentColor"
        d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.74.46 3.42 1.32 4.9L2 22l5.4-1.42a9.8 9.8 0 0 0 4.64 1.18h.01c5.43 0 9.84-4.4 9.84-9.84C21.89 6.4 17.47 2 12.04 2Zm0 17.96h-.01a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.07.81.82-3-.19-.3a8.13 8.13 0 0 1-1.25-4.32c0-4.5 3.66-8.16 8.17-8.16a8.16 8.16 0 0 1 .96 16.28Zm4.47-6.1c-.24-.12-1.5-.74-1.73-.83-.24-.08-.41-.12-.58.13-.17.25-.67.83-.82 1-.15.17-.3.19-.55.06a6.7 6.7 0 0 1-1.97-1.21 7.4 7.4 0 0 1-1.36-1.7c-.14-.25-.01-.39.11-.51.11-.11.25-.3.37-.45.12-.15.17-.25.25-.42.08-.17.04-.31-.03-.44-.07-.12-.56-1.37-.77-1.87-.2-.5-.4-.42-.55-.43h-.47c-.16 0-.42.06-.64.3-.22.25-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.17 1.67 2.65 4.05 3.62.57.24 1.01.38 1.36.49.57.18 1.09.15 1.5.1.45-.07 1.44-.59 1.64-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.17-.46-.29Z"
      />
    </svg>
  )
}
