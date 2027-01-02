# Academia Excel + IA · proyecto de cursos de Karla

Habla siempre en español, corto y claro. Karla prefiere decisiones concretas y paso a paso.
Este repo es la **página de cursos** (membresía) y la **memoria del proyecto de cursos**.
El contenido de redes sociales lo lleva **Lila** en el repo `redes_sociales_karlabauv`.

## Qué manda (fuente única)
1. **Drive · "1. Temario Excel + IA 2027 (vigente)"** — ID `1OiuBP2r-uUmY2h1Q_hV_u17FcRGsE1Jn1sXY8fK0O7E`
   (actualizado 2 ene 2027). Copia en `docs/temario-vigente.md`.
2. Este archivo y `docs/`.
3. Si algo de un chat viejo, de claude.ai o de otro repo choca con el temario vigente, **manda el temario**.

**Ya NO se usan** (versiones viejas, no copiar datos de ahí):
- Temario de claude.ai con "Arranca / Resuelve / Automatiza / Presenta" (https://claude.ai/artifact/J7mKEKDePyJJw5gfkLaDFi).
- Plan de lanzamiento de claude.ai con lanzamiento el 11 de enero y grupo en vivo (https://claude.ai/artifact/VCZHYfYh5tvdU6Z6rkQ1X3).
- Precios viejos: 390, 790, 1,390, 1,690, 1,990.

## Lo vigente (29 dic 2026)
- **Lanzamiento desde el 4 de enero de 2027.** Clase muestra el 4 de enero; Principiante el 11 de enero; Intermedio el 18 de enero.
- **Todo es grabado.** En vivo solo hay dos cosas: la asesoría personalizada y una hora de dudas en grupo incluida en la clase muestra (fecha por confirmar).
- **Niveles:** Principiante (6 clases, ~60 min) · Intermedio (8 clases, ~3 h, el curso fuerte) · Intermedio con Google (feb–mar) · Avanzado (próximamente).
- **Precios:** Clase muestra $99 · Principiante $399 · Intermedio $990 · Asesoría personalizada $500 cada una.
  **Lanzamiento hasta el 31 de enero de 2027:** Principiante $299 · Intermedio $699 (la página regresa sola al precio normal).
  **$200 de descuento** si ya compró Principiante: se aplica al Intermedio **o** a una asesoría, no a las dos.
  Material de práctica: incluido en el precio de cada curso. Los precios **no van en anuncios**: se dan por mensaje.
- **Cobro:** link de Mercado Pago (tarjeta) o transferencia. Nunca escribir número de tarjeta en ningún texto.
- **Canal principal: Facebook** (página, grupos, Marketplace). Instagram después, para dar confianza.
- **Herramienta:** Copilot dentro de Excel + la app gratis de Copilot (o ChatGPT gratis) al lado, para que a nadie le cueste más.
  Karla graba con su cuenta académica de Microsoft hasta comprar una personal.
- **Los 4 pilares** (en todas las clases): la IA no es mala, es una ayuda · entiende lo que necesitas antes de pedirlo ·
  lee antes de usar (también el archivo que te pasan) · no compartas datos personales.
- **Público:** gente que trabaja y tiene poco tiempo. Clases cortas, reto opcional de 5 minutos, sin tareas obligatorias, pocos programas.

## La página (este repo)
| Archivo | Para qué |
|---|---|
| `index.html` | Diseño (morado de la marca, logo KB, verde solo en lo que parece hoja de Excel) |
| `app.js` | Funcionamiento: parte pública, inicio de sesión, cursos por pago, clases, dudas, panel de administración y estadísticas |
| `contenido.js` | Todo el texto: cursos, precios y diapositivas |
| `config.js` | Conexión a Supabase (vacío = modo demostración) |
| `supabase/schema.sql` | Base de datos y reglas de seguridad |

- Vista previa privada en Claude: https://claude.ai/artifact/52guTe8XQkZkM6s857PwUV (slug `20a0e3f2-2ad5-48de-a4b3-a6e61704d1e2`). A Karla le gusta cómo se ve: mantener el diseño.
- Publicar: GitHub Pages (Settings → Pages → main → /root) → https://karvenri-svg.github.io/academia-ia-excel/
- **Hecho (28 dic 2026):** la página ya tiene los cursos, precios y temario vigentes (Clase muestra, Principiante, Intermedio, Asesoría, Avanzado próximamente).
- **Pendiente en la página:**
  1. Que Karla la revise y diga qué perfeccionar (diseño, textos, fotos).
  2. Archivos de Intermedio 4 a 8 (tabla dinámica y proyecto) cuando estén hechos.
  3. Supabase ya está conectado (29 dic 2026). Falta: probar la entrada con correo real, SMTP propio antes del 4 de enero, y subir videos y archivos.
     Los correos de administradoras están solo en Supabase (tabla `admins`), no en este repo.
- El repo es **público**: aquí no van videos, archivos de pago, datos de alumnos ni datos personales de Karla. Eso vive en Supabase y Drive.

## Reglas
1. Nada inventado: ni testimonios, ni resultados, ni cifras. Solo datos verificados o que Karla dijo.
2. Archivos de práctica con datos ficticios. Nunca archivos reales de trabajo.
3. Archivos nuevos **uno por uno**: proponer, esperar el sí de Karla, y luego hacer el siguiente.
4. Karla revisa con el lápiz del iPad: mándale capturas o PDF para marcar, y ella te las regresa.
5. Antes de cambiar algo grande (precios, nombres, fechas), confirmar con Karla y anotar la decisión con fecha en `docs/historial.md`.

## Enlaces
| Qué | Dónde |
|---|---|
| Drive · Cursos Excel + IA 2027 (carpeta) | 1wUTjpEj_QFP1flAeyX_r4nZEyildaRDk |
| Drive · Temario vigente | 1OiuBP2r-uUmY2h1Q_hV_u17FcRGsE1Jn1sXY8fK0O7E |
| Drive · Material por nivel (logística) | 1uH0H36l4SjAkZJW82jveR8mVGZhh9tw0 |
| Drive · Guion v2 de la clase muestra ("El caso del bono") | 10gH4qzRVc_uS5KHSyvDrA7GIiKz83Oeni3RIAblQXog |
| Drive · Archivos de práctica (01, 02, 03) | 1nTXGtHtu_BYbRMj3NjeEYzri1TSsg9rr |
| Drive · Carpeta de cursos anteriores ("EXCEL") | 1votK3_bPBRFKTjT3wPRDtT0ukl8pTs-Q |
| Repo de redes (Lila) | https://github.com/karvenri-svg/redes_sociales_karlabauv |
| Historial de decisiones de este proyecto | `docs/historial.md` |
