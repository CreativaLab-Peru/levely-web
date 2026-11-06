# Propuesta UI/UX — CreativaLab (páginas de consultoría)

> Rediseño de `/consultoria` y creación de `/consultoria-startup`, con cáscara propia
> (sin compartir navbar con el sitio de Levely), identidad CreativaLab y evidencia real.
> Documento de decisión y plan por fases. **Sin código.**
>
> Contexto verificado el 6 de noviembre de 2026 contra el repo `levely-web`
> (`src/pages/consultoria/consultoria-page.tsx`, `src/App.tsx`, `nginx.conf`,
> `public/partners/`) y contra el prototipo `docs/CreativaLab _ Estudio de diseño y
> tecnología.html`.

---

## Índice

1. [Cómo leí tus respuestas](#1-cómo-leí-tus-respuestas)
2. [Resumen ejecutivo](#2-resumen-ejecutivo)
3. [Punto de partida: qué falla hoy](#3-punto-de-partida-qué-falla-hoy)
4. [Qué corregí de la propuesta que me pasaste](#4-qué-corregí-de-la-propuesta-que-me-pasaste)
5. [Arquitectura de marca y de sitio](#5-arquitectura-de-marca-y-de-sitio)
6. [Posicionamiento y tesis](#6-posicionamiento-y-tesis)
7. [Dirección visual (sistema CreativaLab)](#7-dirección-visual-sistema-creativalab)
8. [Página 1 — `/consultoria` (home del estudio)](#8-página-1--consultoria-home-del-estudio)
9. [Página 2 — `/consultoria-startup` (Pack Impulso Digital)](#9-página-2--consultoria-startup-pack-impulso-digital)
10. [Páginas secundarias](#10-páginas-secundarias)
11. [Sin precios públicos: cómo compensarlo](#11-sin-precios-públicos-cómo-compensarlo)
12. [El diagnóstico gratuito, sin devaluar la marca](#12-el-diagnóstico-gratuito-sin-devaluar-la-marca)
13. [Qué hacemos con Levely y Radar](#13-qué-hacemos-con-levely-y-radar)
14. [Conversión y captura de leads](#14-conversión-y-captura-de-leads)
15. [Inventario de pruebas: lo que hay y lo que falta](#15-inventario-de-pruebas-lo-que-hay-y-lo-que-falta)
16. [Calidad técnica no negociable](#16-calidad-técnica-no-negociable)
17. [Medición](#17-medición)
18. [Plan por fases](#18-plan-por-fases)
19. [Riesgos y qué no vamos a hacer](#19-riesgos-y-qué-no-vamos-a-hacer)
20. [Lo que todavía necesito de ti](#20-lo-que-todavía-necesito-de-ti)
21. [Checklist de lanzamiento](#21-checklist-de-lanzamiento)

---

> **Estado al 6 de noviembre de 2026:** las fases 1, 2 y 3 están implementadas en el
> repo — cáscara propia de CreativaLab, home del estudio en `/consultoria`, landing del
> Pack en `/consultoria-startup` y prerender de ambas rutas. Lo que queda es la fase 0
> (fotos, primer proyecto de portafolio, plazos, datos de contacto) y las fases 4 y 5.
> Los campos pendientes están marcados con `TODO` en `src/pages/creativalab/`.
>
> **Tres decisiones posteriores, ya aplicadas:**
> 1. **La home no menciona startups.** Sin banda de anuncio y sin banda de cruce al Pack:
>    `/consultoria-startup` es una página para compartir directo con beneficiarios de
>    ProInnóvate, no una oferta de la home. Queda sin enlaces entrantes a propósito.
> 2. **Home condensada.** Solo lo clave: se fueron "qué te vamos a pedir", "qué define el
>    precio", la cita grande del equipo y la sección entera de garantías (sus tres puntos
>    viven ahora dentro del cierre). Los servicios muestran cuatro ejemplos, no el catálogo.
> 3. **WhatsApp es el canal.** El formulario no envía nada a ningún servidor: arma el
>    mensaje y abre WhatsApp. Por eso no hay endpoint, ni consentimiento de datos, ni
>    página `/gracias` — la confirmación ocurre en el mismo bloque. Esto reemplaza lo que
>    dice §14.

## 1. Cómo leí tus respuestas

Para que lo corrijas en una línea si me equivoqué:

| Tu respuesta | Cómo la apliqué |
|---|---|
| "Te paso este HTML que tiene los colores, logos y todo lo que necesitas" | **CreativaLab es la marca de la consultora.** Su sistema visual (Manrope + Cormorant Garamond, tinta `#151514`, papel `#fbfbf8`, grano, numeración 01–06, fotografía en blanco y negro) reemplaza lo que yo había propuesto sobre los tokens de Levely v2. |
| "Ese HTML es para una nueva página en `/consultoria-startup`, no reemplaza lo que estamos haciendo" | El prototipo **no se publica tal cual en `/consultoria`**. Su sección *Pack Impulso Digital* se convierte en la landing `/consultoria-startup`, y `/consultoria` se rehace como **home del estudio** con la misma marca y la misma cáscara. Las dos páginas comparten header, footer y componentes; cada una tiene su audiencia y su trabajo. |
| "No es necesario publicar precios por ahora" | Fuera la sección de inversión con cifras. En su lugar: **qué determina el precio**, plazos típicos y un compromiso de propuesta en 48–72 h. Con mitigaciones para no perder el filtro que daban los precios (§11). |
| "El diagnóstico es gratuito" | Se mantiene gratis, pero **acotado y con nombre, entregable y plazo** para que no lea como regalo de agencia (§12). |
| "El Radar no se muestra en la consultoría, ¿o sí?" | Correcto: **Radar no se muestra como producto**. Levely sí aparece, una sola vez, como prueba de capacidad del servicio de IA y automatización (§13). |

Si la lectura de la fila 2 no es la que tenías en mente, lo único que cambia es §5; el resto
del documento se sostiene igual.

---

## 2. Resumen ejecutivo

Hay tres piezas y cada una está en un estado distinto:

| Pieza | Estado real |
|---|---|
| `/consultoria` (hoy, marca Levely) | Página de agencia genérica: 5 secciones centradas, 11 tarjetas con icono, cero pruebas y un mockup con datos inventados. Vive dentro del layout del sitio B2C. **Se rehace.** |
| Prototipo CreativaLab (`docs/*.html`) | Sistema visual y de contenido **muy superior**: identidad definida, 5 servicios bien redactados, metodología con resultados por etapa, equipo con roles reales, formulario calificador, política de privacidad. Le faltan fotos, logos y portafolio. **Es la base.** |
| `/consultoria-startup` | No existe. Su contenido ya está escrito dentro del prototipo (Pack Impulso Digital + barra de anuncio de ProInnóvate). **Se extrae a su propia landing.** |

El plan, entonces, no es "rediseñar una página": es **portar la cáscara CreativaLab al stack
del proyecto y construir dos páginas sobre ella** — exactamente el mismo movimiento que ya
hiciste con el prototipo de Levely v2.

Los tres cambios que mueven la aguja:

1. **Cáscara propia de CreativaLab.** Header, footer, tema y tokens propios; `/consultoria`
   sale de `PublicLayout` y sale del navbar de Levely. Hoy un gerente entra a la consultoría
   por una barra de navegación que habla de becas.
2. **Evidencia en vez de promesas.** Fuera el mockup de "Cliente ejemplo"; dentro el
   portafolio real, el equipo con cara y nombre, y Levely como producto propio que prueba la
   capacidad técnica.
3. **Dos audiencias, dos páginas, una marca.** El estudio para empresas e instituciones;
   el Pack Impulso Digital para startups con financiamiento de ProInnóvate / Startup Perú.
   Hoy ese mensaje está mezclado en un solo documento.

---

## 3. Punto de partida: qué falla hoy

### 3.1 Contenido de `/consultoria`

| # | Hallazgo | Por qué importa |
|---|---|---|
| 1 | **Cero pruebas.** Ni un logo, ni un caso, ni un testimonio, ni un nombre, ni una cara. | Es lo que más pesa en una decisión de compra B2B. Sin esto la página solo promete. |
| 2 | **El mockup es ficticio.** Dice literalmente "Panel de proyecto — Cliente ejemplo", con barras al 65 %. | Un comprador con experiencia lo lee como humo. Resta más de lo que suma. Se elimina en la fase 1. |
| 3 | **Titular sin contenido.** "Convertimos tu idea en un sistema que trabaja para ti" no dice para quién, en qué sector ni con qué resultado. | No pasa la prueba de los 5 segundos. El prototipo ya tiene un titular mucho mejor. |
| 4 | **Nadie firma la página.** El equipo no aparece. | En consultoría se contrata gente. El prototipo ya resuelve esto con Dara, Edward y Andy. |
| 5 | **Un solo camino: Calendly en pestaña nueva.** | Falta la vía de baja fricción y falta WhatsApp, que en Perú pesa. El prototipo ya trae un formulario calificador. |
| 6 | **Catálogo de 4 servicios de software** que no coincide con los 5 servicios de CreativaLab. | Dos relatos distintos del mismo negocio conviviendo en el mismo dominio. |
| 7 | **Marca equivocada.** La página se presenta como "Consultoría Levely". | Levely es el producto, no el estudio. El orden correcto es el inverso. |

### 3.2 UI de `/consultoria`

- **Patrón plantilla:** manchas radiales borrosas (`blur-[100px]`), píldora con `Sparkles`,
  todo centrado, tarjetas `rounded-[2rem]`, grids de iconos de Lucide.
- **Jerarquía plana:** cuatro bloques con idéntica estructura (antetítulo + H2 + grid). Nada
  guía la lectura.
- **Densidad baja:** mucho aire, pocos datos. En B2B el público lee y compara.
- **Tema doble heredado** de `PublicLayout`, que nadie va a mantener en dos versiones.

### 3.3 Hallazgo técnico con impacto comercial directo

El sitio es una SPA estática servida por nginx (`try_files ... /index.html`) y los metadatos
se inyectan con `react-helmet-async` en el cliente. Consecuencia: **cuando alguien comparte
`joinlevely.com/consultoria` por WhatsApp o LinkedIn, la vista previa muestra el título y la
imagen del boletín de becas** ("Becas y oportunidades internacionales, cada domingo"). Para
páginas cuyo canal principal es el enlace reenviado —y más aún para una landing que se va a
compartir en grupos de startups de ProInnóvate— es un agujero de conversión. Se arregla
prerenderizando las rutas en el build (§16).

### 3.4 Lo que le falta al prototipo CreativaLab

No es crítica al diseño; es la lista de lo que lo bloquea:

- **Todas las fotos son placeholders** (`Foto pendiente`): hero, estudio, 5 muestras de
  servicio, 3 retratos, galería de 4, portadas de portafolio.
- **Portafolio vacío.** La sección está oculta hasta que haya el primer proyecto.
- **Logos de clientes ocultos** hasta que existan los reales.
- **Sin datos de contacto:** correo, WhatsApp y redes quedaron como "completar".
- **Formulario sin destino:** el endpoint está vacío.
- **Política de privacidad en borrador**, pendiente de revisión legal (Ley N.º 29733).
- **Sin medición** instalada.
- **Sin precio ni plazo** en ningún servicio (coherente con tu decisión, pero hay que
  compensarlo — §11).

---

## 4. Qué corregí de la propuesta que me pasaste

La propuesta original es un buen checklist genérico de consultoría B2B, pero está escrita
para una consultora sin rubro, sin marca y sin stack. Cambios de fondo:

| Propuesta original | Corrección para este caso |
|---|---|
| Rubro con placeholders `[ENTRE CORCHETES]` | Rubro y marca definidos: **CreativaLab, estudio de diseño y tecnología, Cusco**, con cinco servicios ya redactados. |
| Stack: **Next.js + MDX/Sanity + Server Actions + zod + Vercel** | El proyecto es **Vite + React 19 + React Router 7 + Tailwind 4 + base-ui/shadcn**, build estático en Docker/nginx y deploy por GitHub Actions a GHCR. No se reescribe el stack: contenido en módulos TS como en `src/pages/v2/data/`, y prerender de rutas para SEO. |
| Tipografías nuevas: Fraunces / Instrument Serif / Geist / mono | **Manrope + Cormorant Garamond**, las del prototipo. Ni las de la propuesta ni las de Levely v2. |
| Paleta nueva con acento azul `#1F4FFF` o terracota | Paleta CreativaLab: tinta `#151514`, papel `#fbfbf8`, crema `#f5f5f0`, azul `#5687ff`, naranja `#f05a50`, verde `#d2ff7d`. |
| "Franja de 5 a 7 logos de clientes" en el hero | **No hay logos publicables todavía.** El prototipo ya decide bien: la banda queda oculta hasta tener los reales. Lo de `public/partners/` son aliados institucionales de Levely, no clientes del estudio. |
| Casos de estudio con métricas, filtros y PDF | Hay **cero proyectos publicados**. Primero se publica el portafolio con una ficha mínima honesta; las métricas llegan cuando existan. |
| Insights / blog / reportes / MDX | Fuera del alcance. Un blog vacío proyecta menos seriedad que no tenerlo. |
| Bilingüe ES/EN con `hreflang` | Solo español (`es-PE`, como ya marca el prototipo). |
| CRM (HubSpot/Pipedrive) + email transaccional | No hay backend ni presupuesto de CRM. Formulario → endpoint mínimo + copia a correo, y WhatsApp como canal paralelo. |
| Rango de inversión público y comparativa de 3 modelos con precios | **Decidido: sin precios.** Se reemplaza por determinantes del precio, plazos y compromiso de propuesta (§11). |
| "Diagnóstico de 2–3 semanas" como servicio pagado | **Decidido: diagnóstico gratuito**, acotado y con entregable (§12). |
| Nav de 6 ítems con CTA al final | Correcto, y es justo lo que el prototipo ya hace: 5 ítems + "Conversemos". Lo que faltaba era **la cáscara separada del sitio de Levely**. |
| No consideraba el resto del sitio | Se define la arquitectura de marca: CreativaLab (estudio), Levely (producto) y cómo se enlazan (§5 y §13). |

---

## 5. Arquitectura de marca y de sitio

### 5.1 La jerarquía

```
CreativaLab — estudio de diseño y tecnología (la casa, Cusco)
│
├── Servicios a clientes
│   ├── /consultoria            → home del estudio: empresas, instituciones, ONG
│   └── /consultoria-startup    → Pack Impulso Digital: startups con financiamiento
│
└── Productos propios (evidencia, no catálogo)
    └── Levely                  → boletín + Radar de oportunidades
```

Este orden es el que hace fuerte el relato: **un estudio que construye productos propios**.
Levely deja de ser la marca madre incómoda y pasa a ser la prueba de que el estudio
construye y opera software de verdad.

### 5.2 Separación de la cáscara (lo que pediste)

- **Layout exclusivo de CreativaLab**, compartido por las dos rutas de consultoría. No se
  reusa `PublicLayout` ni `LayoutV2`.
- **Header:** wordmark CreativaLab (es tipográfico, no hay que producir un logo) · El estudio
  · Servicios · Portafolio · Metodología · Equipo · botón de WhatsApp. En móvil, el menú
  numerado 01–05 que ya trae el prototipo (sin el ítem del Pack).
- **Footer propio B2B:** navegación, contacto directo (correo y WhatsApp), redes, política de
  privacidad, "© CreativaLab · Cusco, Perú". Un enlace discreto y rotulado a Levely como
  producto propio.
- **Limpieza en el sitio de Levely:** quitar "Consultoria" del navbar B2C y dejar el acceso
  desde el footer. Hoy esa entrada mezcla dos audiencias que no se parecen en nada.
- **Tema único.** Sin toggle claro/oscuro: el sistema CreativaLab es papel y tinta, con
  secciones en tinta como contraste.
- **Aislamiento de estilos.** Los tokens van acotados a una clase raíz propia (el mismo
  patrón que `.levely-v2`), para que el tema shadcn del diseño viejo no interfiera.

### 5.3 Rutas

```
/consultoria                      Home del estudio
/consultoria-startup              Landing del Pack Impulso Digital
/consultoria/servicios/<slug>     5 páginas de servicio (fase 4)
/consultoria/portafolio/<slug>    Fichas de proyecto (cuando haya proyectos)
/consultoria/gracias              Confirmación con pasos siguientes
/consultoria/privacidad           Política de privacidad
```

**Subcarpeta, no subdominio.** Mantiene la autoridad del dominio y no toca infraestructura.
Dicho esto: a mediano plazo CreativaLab debería vivir en su propio dominio
(`creativalab.pe` o similar) — un estudio alojado dentro del dominio de su propio producto
tiene el relato invertido. Estas rutas son el camino corto y correcto para hoy; la migración
a dominio propio es una decisión de negocio, no de diseño, y el trabajo de estas fases se
reutiliza completo (§20).

### 5.4 Qué página hace qué (y cómo evitamos duplicar)

| | `/consultoria` | `/consultoria-startup` |
|---|---|---|
| Audiencia | Empresas, instituciones, ONG, programas | Startups que ya ganaron financiamiento de ProInnóvate / Startup Perú |
| Trabajo de la página | Presentar el estudio completo y generar confianza | Convertir un presupuesto ya aprobado en una propuesta de implementación |
| Contenido propio | Los 5 servicios, portafolio, metodología completa, equipo largo | El pack, sus componentes, cómo encaja con las bases del fondo, plazos, FAQ de contratación |
| Lo que **no** lleva | El detalle del pack (solo una banda de cruce) | El catálogo completo de servicios (solo un enlace) |
| Formulario | General, con "servicio de interés" | Calificador de financiamiento: programa, estado del fondo, fecha prevista, qué necesita implementar |
| Prueba destacada | Portafolio + Levely como producto propio | Proyectos con fondos públicos + formalidad (comprobantes, contrato, plazos) |

Regla: **nada de copiar bloques entre las dos páginas** más allá del header, el footer y los
componentes. Si las dos dicen lo mismo, compiten entre sí en buscadores y confunden al lector.

---

## 6. Posicionamiento y tesis

### 6.1 Lo que el prototipo ya resuelve bien

- "Tu próxima etapa empieza con una buena idea. La construimos contigo." — titular con
  dirección, sin jerga.
- Los cinco servicios están formulados como promesas de resultado, con un bloque
  "Puede incluir" que da alcance sin prometer de más.
- La metodología tiene **resultado por etapa**, que es justo lo que reduce incertidumbre.
- Las notas de alcance ("la pauta pagada se cotiza por separado", "todas las piezas pasan por
  revisión humana") proyectan honestidad profesional. Eso es seriedad real, no decorativa.

Nada de eso se toca. Lo que sigue es lo que falta.

### 6.2 La tesis que le falta

El prototipo describe bien **qué** hace el estudio, pero no afirma **nada discutible**. Una
consultora se recuerda por su opinión. Propuesta:

> **La tecnología no falla por falta de herramientas, falla por falta de dirección. Primero
> el criterio, después la implementación — y la IA solo donde aporta, con revisión humana.**

Esa postura ya está implícita en todo el prototipo (revisión humana, "IA donde aporta
valor", etapa de dirección antes de construir). Solo hay que hacerla explícita: va como
bloque corto después del hero y se repite en una línea en el cierre. Es defendible, es
diferenciadora en un mercado saturado de "hacemos todo con IA", y no obliga a prometer
números.

### 6.3 A quién le hablamos

| Perfil | Qué necesita ver |
|---|---|
| Dueño o gerente de empresa mediana | Que entendemos su operación; portafolio; quiénes son las personas; plazos |
| Área de marketing o comunicaciones | Muestras visuales, piezas reales, capacidad de producción |
| Dirección de ONG, universidad o programa | Formalidad: comprobantes, contrato, metodología, experiencia con programas |
| Fundador de startup con fondo aprobado | Que sabemos cómo funcionan las bases del fondo y que entregamos a tiempo |
| Responsable técnico del cliente | Qué construimos, con qué, propiedad del código y accesos, qué pasa al terminar |

Los cinco deben encontrar su respuesta **sin pedir una llamada**.

---

## 7. Dirección visual (sistema CreativaLab)

El prototipo ya define el sistema. Esto es lo que hay que formalizar al portarlo, más lo que
falta decidir.

### 7.1 Tokens (del prototipo, se respetan)

| Token | Valor | Uso |
|---|---|---|
| Tinta | `#151514` | Texto principal y secciones de contraste |
| Tinta 2 / 3 | `#474744` / `#6b6b66` | Texto secundario y etiquetas |
| Papel | `#fbfbf8` | Fondo principal |
| Crema | `#f5f5f0` | Fondo alterno de sección |
| Carbón | `#1d1d1b` | Bloques oscuros (hero de cierre, pack) |
| Línea | `rgba(21,21,20,0.14)` / `0.32` | Hairlines y bordes de campo |
| Naranja | `#f05a50` | Botón primario, único CTA principal |
| Verde | `#d2ff7d` | Botón secundario y acento de dato |
| Azul | `#5687ff` | Forma y luz: resplandores, discos, el punto del logotipo, foco de campos. **No** se usa en botones |
| Sans | Manrope | Cuerpo, UI, etiquetas |
| Serif | Cormorant Garamond | Énfasis editorial en titulares |
| Escala | `--fs-display` hasta 6.4 rem, `--fs-h2` hasta 4.1 rem | Jerarquía fuerte |
| Radio | 18 px | Tarjetas y campos |
| Ancho máx. | 1360 px, gutter fluido | Contenedor |
| Ritmo vertical | `clamp(80px, 10vw, 168px)` | Separación entre secciones |
| Grano | Textura SVG de ruido | Da materialidad; evita el look "plantilla" |

### 7.2 Reglas de uso que conviene fijar por escrito

- **Un solo color de acción:** naranja para el CTA primario, verde para el secundario.
  El azul queda como forma y luz, nunca como botón — es la regla que el propio
  prototipo declara en su primer comentario de CSS.
- **Serif con disciplina:** Cormorant Garamond aparece una vez por pantalla, en una palabra o
  frase del titular. Es la firma visual; usada de más se vuelve decoración.
- **Fotografía en blanco y negro** (`grayscale(1) contrast(1.08)`) en todo el sitio, **color
  solo en las portadas de portafolio**. Es la regla que más va a hacer que el sitio se vea
  como un estudio y no como una agencia: hay que cumplirla sin excepciones.
- **Numeración de secciones 01–06** como elemento gráfico. Ya está; mantenerla también en la
  landing de startups (con su propia numeración, más corta).
- **Hairlines en vez de tarjetas con sombra.** El prototipo ya va en esa dirección.
- **Contraste verificado:** el azul `#5687ff` **no pasa AA** para texto pequeño sobre papel.
  Para texto enlazado hay que oscurecerlo (del orden de `#2f5fd9`) y reservar `#5687ff` para
  fondos de botón y detalles gráficos.

### 7.3 Qué se elimina del `/consultoria` actual

Manchas radiales borrosas · píldora con `Sparkles` · grids de tarjetas con icono · todo
centrado · `rounded-[2rem]` · `shadow-2xl` · el mockup de "Cliente ejemplo" · Inter como
tipografía · el tema claro/oscuro con toggle.

### 7.4 Producción de imagen (es el cuello de botella visual)

El prototipo pide, como mínimo:

- 1 foto de hero (2400×1500, B/N) — el equipo en el estudio.
- 1 foto de estudio (1200×1500, B/N).
- 5 muestras visuales de servicio (1200×900) — pueden ser piezas de trabajo real.
- 3 retratos (1200×1500, B/N), misma luz y mismo fondo.
- 4 fotos de galería de proceso (B/N).
- Portadas de portafolio, a color, cuando haya proyectos.

Mientras falten, el prototipo oculta los bloques en vez de mostrar placeholders: ese
comportamiento hay que conservarlo al portar. **Una página con menos secciones y fotos
reales se ve más seria que una completa con placeholders.**

---

## 8. Página 1 — `/consultoria` (home del estudio)

Estructura propuesta. Respeta el orden del prototipo y agrega lo que falta (marcado con ✱).

```
┌──────────────────────────────────────────────────────────────┐
│ HEADER CreativaLab: wordmark · 5 ítems · [WhatsApp]          │
├──────────────────────────────────────────────────────────────┤
│ HERO — "Estudio de diseño y tecnología · Cusco, Perú"        │
│   Titular + bajada + 2 CTA + foto del equipo en B/N          │
│   ✱ cinta de 3–4 señales verificables (años, proyectos,      │
│     ciudad, productos propios)                               │
├──────────────────────────────────────────────────────────────┤
│ ✱ TESIS — 3 líneas: criterio antes que herramientas          │
├──────────────────────────────────────────────────────────────┤
│ CLIENTES — banda de logos (oculta hasta tener los reales)    │
├──────────────────────────────────────────────────────────────┤
│ 01 / EL ESTUDIO — quiénes somos, desde dónde, con quién      │
├──────────────────────────────────────────────────────────────┤
│ 02 / SERVICIOS — 5 servicios desplegables                    │
│   ✱ cada uno con su plazo típico                             │
├──────────────────────────────────────────────────────────────┤
│ 03 / PORTAFOLIO — trabajo seleccionado (oculto si vacío)      │
├──────────────────────────────────────────────────────────────┤
│ 04 / METODOLOGÍA — 4 etapas con resultado por etapa          │
├──────────────────────────────────────────────────────────────┤
│ ✱ PRODUCTO PROPIO — Levely: el estudio también construye     │
│   para sí mismo (una sola mención, con enlace)               │

├──────────────────────────────────────────────────────────────┤
│ 05 / EQUIPO — Dara, Edward, Andy + galería de proceso        │
├──────────────────────────────────────────────────────────────┤

│ 06 / CONTACTO — formulario + ✱ "qué pasa después" en 3 pasos │
├──────────────────────────────────────────────────────────────┤
│ FOOTER CreativaLab + enlace rotulado a Levely                │
└──────────────────────────────────────────────────────────────┘
      + barra inferior fija en móvil ✱: un solo botón de WhatsApp
```

### 8.1 Hero

Se mantiene el titular del prototipo. Lo que agrego:

- **Cinta de 3–4 señales verificables** debajo de los CTA. Sin métricas inventadas: años de
  trabajo juntos, cantidad de proyectos entregados, ciudad, "construimos y operamos nuestro
  propio producto". Todas comprobables hoy.
- **CTA primario: WhatsApp**, con el mismo botón naranja en header, hero, cierre y barra
  móvil. Secundario: "Ver servicios".
- La foto de hero en B/N es obligatoria antes de publicar. Sin ella, el hero se queda a una
  columna con el titular grande — se ve mejor que con un recuadro vacío.

### 8.2 Tesis (nueva)

Tres líneas, fondo crema, sin icono ni tarjeta. La postura de §6.2. Es la sección que vuelve
la página memorable y cuesta medio día.

### 8.3 Servicios

El contenido del prototipo es bueno; dos ajustes:

- **Plazo típico por servicio** ("3–5 semanas", "2 semanas"). No es precio, es expectativa, y
  es lo que más preguntan. Compensa en parte la ausencia de precios (§11).
- **"Qué te vamos a pedir"**: 2–3 ítems por servicio (accesos, materiales, una persona de
  contacto, tiempos de revisión). Es el detalle que distingue a quien ya hizo el trabajo
  muchas veces de quien lo está improvisando.
- Mantener los desplegables cerrados por defecto, con el resumen siempre visible: la sección
  tiene cinco servicios y abierta sería interminable.

### 8.4 Portafolio

Mientras no haya proyectos, la sección se mantiene oculta (como ya decide el prototipo). En
cuanto haya **uno**, se publica. Ficha mínima honesta: cliente o sector, desafío en una
línea, qué construimos, qué entregamos, una imagen a color. Sin métricas inventadas; si hay
un número real, va arriba y en grande.

### 8.5 Metodología

Se respeta tal cual (Entender → Dar dirección → Crear y construir → Activar y acompañar, con
resultado por etapa). Agregaría **duración típica por etapa** por la misma razón que en
servicios.

### 8.6 Producto propio (nueva, y la más valiosa)

Un bloque, no una sección entera:

> **También construimos para nosotros.** Levely es nuestro producto: un sistema que busca,
> filtra y explica oportunidades internacionales, y las entrega por correo todos los días.
> Lo diseñamos, lo construimos y lo operamos. → *Verlo funcionando*

Por qué importa: es la prueba verificable de que el estudio **construye y opera** software de
IA, no solo lo promete. Ninguna agencia local puede mostrar lo mismo. Una sola mención, sin
métricas discutibles, sin convertir la página del estudio en una página de Levely (§13).

### 8.7 Cómo trabajamos contigo (nueva)

El bloque que casi nadie pone y que más tranquiliza:

- El código, los diseños y los accesos quedan **a tu nombre** al cerrar el proyecto.
- Trabajamos bajo **NDA** si lo necesitas.
- **Sin dependencia:** si sigues con otro proveedor, entregamos todo documentado.
- Alcance y entregables por escrito antes de empezar; cambios de alcance, por escrito también.
- **Comprobantes y contrato formal** (importante para instituciones y fondos públicos).
- **Tiempo de respuesta comprometido** durante y después del proyecto.

Hoy la página de `/consultoria` ya intenta este argumento ("todo es tuyo"); aquí se vuelve
verificable y se amplía a lo que un comprador institucional realmente pregunta.

### 8.8 Contacto

Se mantiene el formulario del prototipo (está bien calificado) y se agrega:

- **"Qué pasa después"** en 3 pasos: respondemos en 24 h hábiles → sesión de diagnóstico de
  45 min sin costo → propuesta escrita en 48–72 h. Si no encajamos, lo decimos y sugerimos a
  quién buscar.
- **WhatsApp visible** junto al formulario, no como CTA principal.
- Confirmación en pantalla **y** por correo, con esos mismos pasos.

---

## 9. Página 2 — `/consultoria-startup` (Pack Impulso Digital)

Landing corta, de una sola intención. No repite el catálogo del estudio.

```
┌──────────────────────────────────────────────────────────────┐
│ HEADER CreativaLab (el mismo)                                │
├──────────────────────────────────────────────────────────────┤
│ HERO — "Conseguiste el financiamiento. Construyamos tu       │
│   siguiente etapa." · Para beneficiarios de Startup Perú y   │
│   concursos de ProInnóvate · [Solicitar propuesta]           │
├──────────────────────────────────────────────────────────────┤
│ 01 / QUÉ RESUELVE — las 3 urgencias típicas de un proyecto   │
│   con fondo aprobado (plazos de rendición, entregables       │
│   comprometidos, equipo sin perfil técnico)                  │
├──────────────────────────────────────────────────────────────┤
│ 02 / COMPONENTES DEL PACK — modular, 6 componentes           │
│   con entregable y plazo por componente                      │
├──────────────────────────────────────────────────────────────┤
│ 03 / CÓMO ENCAJA CON TU FONDO — qué pedimos, qué entregamos, │
│   comprobantes, cronograma alineado a tus hitos              │
├──────────────────────────────────────────────────────────────┤
│ 04 / CÓMO TRABAJAMOS — metodología en versión corta          │
├──────────────────────────────────────────────────────────────┤
│ 05 / QUIÉN LO HACE — equipo en versión corta                 │
├──────────────────────────────────────────────────────────────┤
│ 06 / PREGUNTAS — FAQ de contratación con fondos públicos     │
├──────────────────────────────────────────────────────────────┤
│ CTA — formulario calificador (programa, estado del fondo,    │
│   fecha prevista, qué necesitas implementar)                 │
├──────────────────────────────────────────────────────────────┤
│ FOOTER (el mismo) + enlace al estudio completo               │
└──────────────────────────────────────────────────────────────┘
```

Claves de esta página:

- **Hablar el idioma del fondo**, no el de la agencia: hitos, rendición, bases, actividades
  aprobadas, plazos. Quien ganó un concurso tiene un calendario encima; la página tiene que
  demostrar que lo entendemos.
- **La nota legal del prototipo se mantiene visible** ("la contratación con recursos del fondo
  está sujeta a las bases… CreativaLab brinda servicios independientes"). Esa honestidad es
  exactamente lo que genera confianza en este público.
- **FAQ** con lo que realmente se pregunta: ¿emiten factura?, ¿pueden ajustarse a los plazos
  de rendición?, ¿qué pasa si el fondo se retrasa?, ¿entregan documentación para el informe
  técnico?, ¿el código queda a nombre de la startup?
- **Un solo CTA:** "Solicitar propuesta para mi proyecto".
- **Distribución:** es la página pensada para compartirse en grupos de beneficiarios de
  ProInnóvate. Imagen OG propia y carga rápida en móvil son requisitos, no detalles (§16).

---

## 10. Páginas secundarias

| Página | Cuándo | Contenido |
|---|---|---|
| **Servicio** (×5) | Fase 4 | Problema → síntomas → qué hacemos → qué incluye → qué pedimos → plazo → trabajo relacionado → CTA. Una pantalla y media. |
| **Ficha de proyecto** | Cuando haya el primer proyecto | Resumen arriba, desafío, qué construimos, resultado, imágenes a color, CTA. URL propia y OG propio para reenviar. |
| ~~Gracias~~ | — | Descartada: el formulario abre WhatsApp y confirma en el mismo bloque, con el enlace de respaldo si el navegador bloquea la pestaña. |
| **Privacidad** | Fase 2 | El borrador del prototipo, revisado legalmente y con titular de datos completo (Ley N.º 29733). |
| **404** | Fase 5 | Propia de CreativaLab, con enlaces a estudio y contacto. |

---

## 11. Sin precios públicos: cómo compensarlo

Decidido: no se publican precios. El costo de esa decisión es real —se pierde el filtro
automático de presupuesto y aparecen leads que nunca iban a cerrar—, así que hay que
compensarlo por diseño:

1. **Plazos sí.** Plazo típico por servicio y por etapa. Es la segunda pregunta del comprador
   y responderla sin precio ya ordena expectativas.
2. **Qué determina el precio**, explícito en una línea por servicio: alcance, cantidad de
   piezas o vistas, integraciones, si hay migración de datos, duración del acompañamiento.
   Es la mejor alternativa honesta a una cifra.
3. **Formulario calificador** (ya lo trae el prototipo): tamaño de la organización, fecha
   prevista y, en la landing de startups, el estado del financiamiento. Eso filtra en la
   entrada, que es donde el precio filtraba.
4. **Compromiso de propuesta:** "propuesta escrita en 48–72 h después de la sesión". Convierte
   la ausencia de precio en una promesa de proceso.
5. **Anclaje suave**, opcional y sin cifras: "trabajamos con proyectos desde 3 semanas de
   dedicación" comunica escala sin publicar tarifas.
6. **Revisar en 60–90 días con datos.** Si más de la mitad de las consultas llegan sin
   presupuesto viable, publicar un "desde" deja de ser opcional. Queda como decisión abierta,
   no cerrada.

---

## 12. El diagnóstico gratuito, sin devaluar la marca

Se mantiene gratuito. Para que no lea como el regalo de cualquier agencia, hay que darle
nombre, límites y entregable:

- **Nombre y forma:** "Sesión de diagnóstico · 45 minutos · sin costo".
- **Entregable concreto:** un resumen escrito en 48 h con el desafío definido, prioridades y
  el alcance sugerido. Es la etapa 1 de la metodología del prototipo, hecha visible.
- **Límites explícitos:** la sesión es de diagnóstico, no de producción. No incluye
  auditoría técnica profunda, ni propuesta creativa, ni piezas.
- **Con filtro antes:** se agenda después del formulario, no antes. Un diagnóstico que
  cualquiera agenda sin contexto se convierte en soporte gratuito.
- **Decir que puede no haber encaje:** "si no somos lo que necesitas, te lo decimos y te
  sugerimos a quién buscar". Nada genera más confianza que estar dispuesto a perder la venta.

Así "gratis" deja de ser un descuento y pasa a ser **el primer paso de un método**.

### Elemento diferenciador opcional (fase 5)

Si en algún momento quieres un gancho de baja fricción para quien solo investiga, el que
mejor encaja con el estudio es un **diagnóstico interactivo de 6 preguntas** (qué quieres
lanzar, en qué estado está, qué tienes hoy, fecha objetivo, quién lo va a mantener, si hay
financiamiento) que devuelva **qué servicios recomendamos, en qué orden y con qué plazo** —
sin precio, coherente con §11. Califica y captura en el mismo paso, se construye sin backend
y es lo que se comparte. Lo dejo como fase posterior, no como requisito de lanzamiento.

---

## 13. Qué hacemos con Levely y Radar

Tu intuición es correcta. La diferencia es entre **vender Radar** y **usar Levely como
prueba**:

| | Decisión | Por qué |
|---|---|---|
| **Radar como producto en la consultoría** | **No.** Ni sección, ni servicio, ni enlace a `/radar-empresas`. | Radar le vende monitoreo de convocatorias a ONG, profesionales e incubadoras. Mandar a un gerente de empresa a esa página rompe el pitch y confunde la oferta. |
| **Levely como prueba de capacidad** | **Sí**, una sola vez, en el bloque de producto propio (§8.6) y una línea en el servicio de IA y automatización. | Es la evidencia verificable de que el estudio construye y **opera** sistemas de IA en producción. Es el activo diferenciador y sería un desperdicio no usarlo. |
| **Cifras del Radar (40+ vs 100+ fuentes)** | No entran en la consultoría, pero **hay que corregirlas igual** en el sitio de Levely: las dos cifras se contradicen entre el hero y las pruebas de `/radar-empresas`. | Si un lead compara ambas, pierde confianza en todos los demás números. Queda como tarea aparte, fuera de estas fases. |

En el servicio "IA y automatización", una línea basta: *"Es lo que hacemos para nuestro propio
producto: un agente que revisa fuentes todos los días y entrega resultados sin intervención
humana."* Sin cifras discutibles y sin sacar al lector de la página.

---

## 14. Conversión y captura de leads

### 14.1 Un canal, no cuatro

WhatsApp es el canal real del estudio, así que es el único CTA primario:

- **Header, hero, cierre y barra móvil:** el mismo botón naranja a WhatsApp.
- **El formulario también termina en WhatsApp.** Cuatro campos (nombre, organización,
  qué te interesa, el proyecto en breve) que arman el mensaje y lo abren escrito. No
  envía nada a un servidor: por eso no hay endpoint, ni correo obligatorio, ni casilla
  de consentimiento — los datos van del teléfono de la persona a la conversación.
- **Respaldo:** si el navegador bloquea la pestaña, el enlace queda a la vista.
- **En la landing del Pack:** el mismo formulario, pidiendo el programa en lugar del
  servicio.
- **Agenda:** si se mantiene Calendly (`calendly.com/joinlevely/30min`), debería migrar a
  una cuenta con la marca CreativaLab. Un enlace de agenda con otro nombre, en la primera
  interacción, delata que la marca es nueva.

### 14.2 Lo que se gana y lo que se pierde

Se gana el camino más corto y el canal que la gente ya usa. Se pierde el registro propio:
los leads viven solo en WhatsApp, sin tablero ni trazabilidad. Si el volumen crece y
empiezan a perderse conversaciones, el paso siguiente es una función serverless que
guarde una copia antes de abrir WhatsApp — no un CRM.

**Kit (ex ConvertKit) no es el destino de estos leads.** Es la herramienta del boletín
B2C; mezclarlos contamina las métricas de los dos negocios.

### 14.3 Detalles que sí mueven la conversión

- Barra inferior fija en móvil con un solo botón de WhatsApp (el parque local es Android de
  gama media y el tráfico va a ser mayoritariamente móvil).
- Confirmación en pantalla, con el enlace de respaldo a WhatsApp.
- Promesa de respuesta en 24 h hábiles **con alguien responsable de cumplirla**.
- La política de privacidad dice lo que de verdad pasa: el sitio no guarda nada y los
  mensajes se transmiten por WhatsApp.

---

## 15. Inventario de pruebas: lo que hay y lo que falta

| Prueba | Estado | Acción |
|---|---|---|
| Equipo con roles definidos (Dara, Edward, Andy) | **Escrito**, sin fotos | Sesión de retratos B/N, misma luz y fondo |
| Levely como producto propio en producción | **Disponible hoy** | Bloque de producto propio (§8.6) |
| Portafolio | **Vacío** | Publicar al menos 1 proyecto con ficha mínima. Es la pieza que más falta |
| Logos de clientes | **Sin logos reales**; la banda está oculta | Reunir 4–6 con autorización escrita. Mientras no haya, sigue oculta |
| Logos institucionales en `public/partners/` (PRODUCE, PROINNOVATE, Startup Perú, AIESEC, U. Continental, Mujeres Digitales) | Son aliados **de Levely**, no clientes del estudio | Usar solo si describen una relación real de CreativaLab, y rotulados como lo que son |
| Testimonios | **Ninguno** del estudio (los de `public/testimonios/` son del producto B2C) | Pedir 1–2 citas con nombre, cargo y organización al cerrar los próximos proyectos |
| Experiencia en programas de innovación (hackathons, preincubación) | Mencionada, **sin evidencia publicada** | Es el servicio más diferenciador: conviene documentar un programa con fotos y números de participantes |
| Datos de contacto y redes | **Pendientes** en el prototipo | Definir correo, WhatsApp y redes del estudio |
| Política de privacidad | **Borrador** | Revisión legal antes de publicar |

Regla que atraviesa todo el rediseño: **mejor un hueco que un dato inventado.** Si no hay
testimonios, no hay sección de testimonios. Y el mockup de "Cliente ejemplo" se elimina en la
fase 1, antes que cualquier otro cambio visual.

---

## 16. Calidad técnica no negociable

- **Prerender de las rutas de consultoría en el build.** Arregla §3.3: cada ruta debe servir
  su propio `<title>`, descripción e imagen OG en el HTML, no por JS. Es el arreglo con mayor
  retorno de todo el plan, porque el canal principal es el enlace reenviado por WhatsApp y
  LinkedIn — y más todavía para la landing de startups.
- **Imagen OG propia** para `/consultoria`, para `/consultoria-startup` y para cada ficha de
  proyecto.
- **Datos estructurados:** `Organization` / `ProfessionalService` con la dirección en Cusco.
  Suma también para búsquedas locales.
- **Sitemap:** agregar las rutas nuevas. Hoy `public/sitemap.xml` lista `/universidades`, que
  ya no existe como ruta, y no lista `/radar-empresas`: hay que corregirlo.
- **Rendimiento:** LCP < 2.5 s en móvil con 4G. Las fotos B/N son el principal riesgo de peso:
  WebP/AVIF, `width`/`height` declarados, `loading="lazy"` fuera del hero. Solo dos familias
  tipográficas, con `font-display: swap`; nada de cargar Inter ni los TTF de Arial de
  `index.css` en estas rutas.
- **Accesibilidad AA:** contraste verificado (azul de texto oscurecido, §7.2), foco visible,
  navegación por teclado en el menú móvil y en los desplegables de servicios, `alt`
  descriptivos, áreas táctiles de 44 px, etiquetas reales en el formulario. El prototipo ya
  trae "Saltar al contenido", `aria-expanded` y marcas `aria-hidden`: hay que conservarlo al
  portar, que es justo lo que se suele perder en una migración a componentes.
- **Un H1 por página** y jerarquía de encabezados correcta en las dos páginas.
- **Estados del formulario** diseñados: cargando, error de red, error de validación por campo,
  éxito. El prototipo tiene el mensaje de éxito; faltan los de error.
- **Al portar:** el prototipo es JS sin dependencias (menú móvil, desplegables, filtros de
  portafolio, modal de política, banda de anuncio, toggles de revisión). Esos comportamientos
  se reconstruyen con los componentes del proyecto; conviene usar el mismo enfoque que el port
  de Levely v2, incluido el script de extracción de assets.
- **Quitar los restos de revisión:** `window.__CL` con `reviewToggle` y los bloques
  `data-review-only` son andamios del prototipo y no deben llegar a producción.

---

## 17. Medición

Hoy no hay analítica instalada en el proyecto. Antes de lanzar, herramienta liviana
(Plausible o GA4) y estos eventos:

| Evento | Qué responde |
|---|---|
| `cta_conversemos_click` (con posición: header / hero / servicios / cierre) | Dónde decide la gente |
| `form_enviado` y `form_error` (por campo) | Si el formulario está perdiendo leads |
| `whatsapp_click` | Peso del canal informal |
| `servicio_desplegado` (cuál) | Qué servicio interesa de verdad |
| `pack_startup_view` y origen del tráfico | Si la landing de ProInnóvate se está compartiendo |
| `portafolio_proyecto_view` | Intención real de compra |
| Origen de los leads que **cierran**, no de los que llegan | Dónde invertir |
| Tiempo de primera respuesta | Si cumplimos la promesa de 24 h |

Referencias para juzgar el resultado: visita → consulta calificada entre 1 % y 3 % en B2B de
servicios; en la landing de startups debería ser más alta, porque el público llega con
presupuesto aprobado.

---

## 18. Plan por fases

El camino crítico **no es el código, son las fotos y el primer proyecto de portafolio**. Las
fases están ordenadas para que cada una deje algo publicable y para que ninguna dependa de
material que todavía no existe.

---

### Fase 0 — Materia prima y decisiones

**Objetivo:** reunir lo único que no se puede diseñar.

**Entregables**

- Sesión de fotos: hero, estudio, 3 retratos B/N y galería de proceso (§7.4).
- Al menos **un proyecto de portafolio** documentado: desafío, qué construimos, qué
  entregamos, imágenes a color, autorización del cliente.
- Logos de clientes con autorización escrita (los que haya; si no hay, la banda queda oculta).
- Datos de contacto definitivos: correo del estudio, WhatsApp y redes.
- Plazos típicos por servicio y por etapa de la metodología.
- "Qué determina el precio" redactado para cada servicio (§11).
- Tesis del estudio elegida (§6.2).
- Señales verificables del hero (años, proyectos, ciudad).
- Política de privacidad revisada legalmente, con titular de datos.
- Decisión sobre la cuenta de agenda con marca CreativaLab.

**Qué necesito de ti:** todo lo anterior. Es la fase que más depende de ti y la que puede
bloquear el resto.

**Listo cuando:** existe una carpeta con las fotos finales y un documento con los textos
reales, sin placeholders.

**Duración:** 1–2 semanas de tu lado (la sesión de fotos y el portafolio son lo más lento).

---

### Fase 1 — Cáscara CreativaLab y base técnica

**Objetivo:** que la consultoría deje de ser parte del sitio de becas y arreglar lo que hoy
cuesta leads. Es la fase que avanza sin depender de la fase 0.

**Entregables**

- Layout propio de CreativaLab: header, footer, menú móvil, banda de anuncio, sin toggle de
  tema, estilos acotados a su clase raíz. Fuera de `PublicLayout`.
- Tokens del sistema formalizados (paleta, dos tipografías, escala, radio 18 px, ritmo
  vertical, grano) y componentes base: botón, campo, fila de servicio desplegable, tarjeta de
  proyecto, cita, bloque numerado de sección.
- Grupo de rutas `/consultoria*` preparado.
- `/consultoria` fuera del navbar del sitio Levely; enlace cruzado desde el footer.
- **Prerender + metadatos e imagen OG propios** por ruta (arregla la vista previa al
  compartir).
- Sitemap corregido y analítica instalada con los eventos de §17.
- Endpoint del formulario funcionando, con copia a correo.
- **Eliminado el mockup de "Cliente ejemplo"** y el contenido viejo de `/consultoria`.
- Andamios de revisión del prototipo removidos (§16).

**Listo cuando:** las dos rutas existen con la identidad CreativaLab, no comparten navegación
con el sitio de Levely, el formulario entrega leads y al compartir cualquiera de los dos
enlaces por WhatsApp aparece la vista previa correcta.

**Duración:** 1,5 semanas.

---

### Fase 2 — `/consultoria`, home del estudio

**Objetivo:** la página que genera confianza, con las secciones de §8 y contenido real.

**Entregables**

- Hero con foto real y cinta de señales verificables.
- Bloque de tesis.
- 01 El estudio · 02 Servicios (los 5, con plazo y "qué te vamos a pedir") · 04 Metodología
  con duración por etapa · 05 Equipo con retratos reales y galería.
- 03 Portafolio con el primer proyecto publicado.
- Bloque de producto propio (Levely) y banda de cruce al Pack.
- "Cómo trabajamos contigo" (propiedad, NDA, salida, comprobantes, respuesta).
- 06 Contacto con "qué pasa después", WhatsApp y confirmación por correo.
- Barra inferior fija en móvil.
- `/consultoria/gracias` y `/consultoria/privacidad`.

**Listo cuando:** cinco personas del público objetivo leen el hero y pueden decir sin ayuda
qué hace el estudio, para quién y cómo empieza un proyecto.

**Duración:** 2 semanas.

---

### Fase 3 — `/consultoria-startup`, Pack Impulso Digital

**Objetivo:** convertir financiamiento aprobado en propuestas, con lenguaje de fondo público.

**Entregables**

- Las 6 secciones de §9, con los componentes del pack y su entregable y plazo.
- "Cómo encaja con tu fondo": qué pedimos, qué entregamos, comprobantes, cronograma por
  hitos, nota legal visible.
- FAQ de contratación con fondos públicos.
- Formulario calificador con los campos de financiamiento.
- Imagen OG propia pensada para compartirse en grupos de beneficiarios.
- Banda de anuncio activa en la home del estudio.

**Listo cuando:** un fundador con fondo aprobado entiende en una pasada qué puede contratar,
en cuánto tiempo y qué papeles recibe.

**Duración:** 1 semana.

---

### Fase 4 — Profundidad: servicios y portafolio

**Objetivo:** darle material a quien compara proveedores y necesita convencer a su directorio.

**Entregables**

- 5 páginas de servicio con la plantilla fija de §10.
- Fichas de proyecto para cada caso nuevo, con URL y OG propios.
- Enlaces cruzados servicio ↔ proyecto.
- Filtros de portafolio por categoría, activos solo cuando haya proyectos suficientes.

**Listo cuando:** cada servicio y cada proyecto se entiende sin contexto en 60 segundos y se
puede reenviar como enlace.

**Duración:** 1–2 semanas.

---

### Fase 5 — Calidad, lanzamiento e iteración

**Objetivo:** que todo lo anterior aguante el escrutinio de un comprador y de Google.

**Entregables**

- QA de accesibilidad AA (contraste, teclado en menú y desplegables, foco, lectores).
- Rendimiento: LCP < 2.5 s en móvil, imágenes optimizadas, sin fuentes innecesarias.
- SEO: datos estructurados, metadatos por ruta, sitemap, URLs legibles, sin contenido
  duplicado entre las dos páginas.
- Revisión en dispositivos reales (Android de gama media).
- 404 propia y estados de error del formulario.
- Tablero de métricas con los eventos de §17.
- **Después del lanzamiento:** revisión a los 30 días (dónde abandonan, qué servicio se
  despliega más, qué CTA convierte) y a los 60–90 (decisión sobre publicar precios, §11).
- Opcionales, en este orden: diagnóstico interactivo de 6 preguntas (§12) y, solo con
  compromiso de publicar al menos una nota al mes, una sección de publicaciones.

**Duración:** 1 semana + iteración continua.

---

### Resumen del plan

| Fase | Foco | Duración |
|---|---|---|
| 0 | Fotos, primer proyecto, datos y decisiones | 1–2 semanas (de tu lado) |
| 1 | Cáscara CreativaLab y base técnica | 1,5 semanas |
| 2 | `/consultoria` — home del estudio | 2 semanas |
| 3 | `/consultoria-startup` — Pack Impulso Digital | 1 semana |
| 4 | Páginas de servicio y portafolio | 1–2 semanas |
| 5 | Calidad, lanzamiento e iteración | 1 semana |

**Total: 7 a 9 semanas**, con algo publicable al final de cada fase. Las fases 0, 1, 2 y 5 son
el mínimo viable; si hay que acortar, el orden de sacrificio es 4 → 3.

**Si la urgencia es la landing de startups** (porque hay una convocatoria de ProInnóvate en
curso), el orden cambia a 0 → 1 → 3 → 2 → 4 → 5: con la cáscara lista, la landing se publica
sola y la home del estudio llega después.

---

## 19. Riesgos y qué no vamos a hacer

### Riesgos

| Riesgo | Mitigación |
|---|---|
| La fase 0 se estira (fotos y portafolio) y bloquea todo | La fase 1 es técnica y avanza en paralelo; los bloques sin material se mantienen ocultos, no con placeholders |
| No hay ningún proyecto publicable | Publicar un proyecto propio (Levely, o la web del estudio) como ficha de portafolio, rotulado como propio |
| Sin precios, llegan leads sin presupuesto | Formulario calificador + plazos + revisión de la decisión a los 60–90 días (§11) |
| El diagnóstico gratuito se convierte en soporte gratis | Acotado por escrito, agendado después del formulario (§12) |
| Dos páginas de consultoría compitiendo entre sí | Reparto explícito de contenido (§5.4) y cero bloques duplicados |
| Tres sistemas de diseño conviviendo (shadcn viejo, Levely v2, CreativaLab) | Tokens acotados por clase raíz, como ya se hace con `.levely-v2`; no tocar el tema global |
| CreativaLab alojado en el dominio de su propio producto confunde la marca | Enlaces cruzados rotulados y, a mediano plazo, dominio propio (§5.3) |
| Se pierde la accesibilidad del prototipo al portarlo a componentes | QA de teclado y foco en la fase 5, con el prototipo como referencia de comportamiento |

### Qué no vamos a hacer

- Migrar a Next.js por estas páginas.
- Agregar CMS ni CRM antes de que el volumen lo exija.
- Mostrar Radar como producto dentro de la consultoría.
- Publicar portafolio, logos o testimonios inventados, ni mantener placeholders visibles.
- Abrir un blog sin compromiso de publicar.
- Versión en inglés.
- Fotos de stock, carruseles automáticos, pop-ups de newsletter, animaciones que bloqueen el
  scroll.
- Publicar un solo dato que no podamos sostener.

---

## 20. Lo que todavía necesito de ti

Resueltas: marca (CreativaLab), precios (no se publican), diagnóstico (gratuito y acotado),
Radar (no se muestra). Quedan estas:

1. **¿`/consultoria` pasa a ser la home de CreativaLab?** Es la lectura de §1, fila 2. Si en
   realidad querías conservar una página de consultoría con marca Levely además de CreativaLab,
   dímelo: cambia §5 (serían dos marcas y dos cáscaras, y no lo recomiendo con un equipo de
   tres personas).
2. **Dominio.** ¿Dejamos CreativaLab en `joinlevely.com/consultoria*` por ahora, o apuntamos a
   un dominio propio en el mediano plazo? Afecta canónicos y medición, no el diseño.
3. **¿Hay un proyecto publicable hoy?** Es la pieza que más falta. Si no hay ninguno con
   autorización, decidimos entre proyecto propio o portafolio oculto en el lanzamiento.
4. **Fecha de la sesión de fotos.** Es lo que fija la fecha de la fase 2.
5. **Correo, WhatsApp y redes** del estudio.
6. **¿Hay urgencia de convocatoria?** Si ProInnóvate tiene una ventana abierta, invertimos el
   orden de las fases 2 y 3 (§18).

Con 1, 3 y 6 resueltos puedo empezar la fase 1 de inmediato; el resto se puede ir completando
mientras avanza.

---

## 21. Checklist de lanzamiento

- [ ] `/consultoria` ya no vive en `PublicLayout` y no aparece en el navbar de Levely
- [ ] Header, footer y tema propios de CreativaLab en las dos rutas
- [ ] Mockup de "Cliente ejemplo" eliminado; cero datos inventados en el sitio
- [ ] Andamios del prototipo removidos (`window.__CL`, bloques de solo revisión)
- [ ] Ningún placeholder de foto visible: o hay foto real, o el bloque está oculto
- [ ] Todas las fotos en B/N, color solo en portadas de portafolio
- [ ] Equipo con retratos y roles reales (Dara, Edward, Andy)
- [ ] Al menos un proyecto en el portafolio, o la sección oculta
- [ ] Logos solo con autorización escrita, o banda oculta
- [ ] Plazos típicos por servicio y por etapa publicados
- [ ] Diagnóstico gratuito con nombre, duración, entregable y límites explícitos
- [ ] Un solo CTA primario por página, mismo texto y color en todas sus apariciones
- [ ] Barra inferior fija en móvil con el botón de WhatsApp
- [ ] Formulario armando el mensaje de WhatsApp, con validación y enlace de respaldo
- [ ] Ningún rastro de startups ni del Pack en la home
- [ ] Política de privacidad revisada legalmente
- [ ] Vista previa correcta al compartir las dos rutas por WhatsApp y LinkedIn
- [ ] OG propio en `/consultoria`, `/consultoria-startup` y fichas de proyecto
- [ ] Sitemap actualizado y datos estructurados con dirección en Cusco
- [ ] Analítica con los eventos de §17 funcionando
- [ ] Contraste AA verificado (azul de texto oscurecido, no `#5687ff`)
- [ ] Teclado y foco verificados en menú móvil y desplegables de servicios
- [ ] LCP < 2.5 s en móvil con 4G
- [ ] Sin contenido duplicado entre las dos páginas
- [ ] 404 propia de CreativaLab
- [ ] Revisado en un Android de gama media real
- [ ] Promesa de respuesta en 24 h con alguien responsable de cumplirla
