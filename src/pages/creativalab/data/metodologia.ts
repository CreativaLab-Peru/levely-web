/** Las cuatro etapas, en versión corta. Cada una declara su resultado: es lo
 *  que reduce la incertidumbre de quien todavía no nos conoce.
 *
 *  `duracion` queda vacía a propósito. TODO: completar con duraciones reales.
 */
export type Etapa = {
  num: string
  nombre: string
  texto: string
  resultado: string
  duracion?: string
}

export const etapas: Etapa[] = [
  {
    num: "01",
    nombre: "Entender",
    texto:
      "Conocemos tu organización, lo que quieres conseguir y las herramientas que ya tienes.",
    resultado: "Un desafío definido y prioridades claras.",
  },
  {
    num: "02",
    nombre: "Dar dirección",
    texto: "Acordamos el enfoque, el alcance, los entregables y el cronograma.",
    resultado: "Una ruta de trabajo compartida.",
  },
  {
    num: "03",
    nombre: "Crear y construir",
    texto:
      "Diseñamos, desarrollamos y producimos. Usamos IA donde aporta, con revisión humana siempre.",
    resultado: "Una solución que puedes revisar y probar.",
  },
  {
    num: "04",
    nombre: "Activar y acompañar",
    texto:
      "Ponemos en marcha lo construido y entregamos los materiales y la capacitación necesarios.",
    resultado: "Un proyecto listo para usar, publicar o lanzar.",
  },
]
