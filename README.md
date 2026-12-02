# Cursos IA + Excel · Karla Vargas

Página de cursos con membresía. Tiene una parte pública (inicio, cursos, temario, presentación) y una zona de alumnos con inicio de sesión. Cada alumno ve solo los cursos que pagó.

**Qué incluye**

- **Página pública:** cursos, precios, temario y una presentación tipo Canva para mandar a clientes.
- **Inicio de sesión con correo:** el alumno recibe un enlace por correo y no necesita contraseña.
- **Cursos por pago:** el Curso 1 es gratis para cualquiera que entre. Los de pago se activan cuando tú confirmas el pago.
- **Cada clase:** video, diapositivas, archivos para descargar, reto opcional de 5 minutos y dudas.
- **Panel de administración:** activar cursos, responder dudas, poner los videos y ver estadísticas de visitas.

## Archivos

| Archivo | Para qué sirve |
| --- | --- |
| `index.html` | Estructura y diseño de la página |
| `app.js` | Funcionamiento (no necesitas tocarlo) |
| `contenido.js` | **Todo el texto:** cursos, precios, temario y diapositivas. Aquí editas |
| `config.js` | Datos de conexión con Supabase |
| `supabase/schema.sql` | Base de datos y reglas de seguridad |

## 1. Verla en modo demostración

Mientras `config.js` esté vacío, la página funciona sola en el navegador, con datos de ejemplo. Entra en **Entrar** y prueba como alumna o como administradora. Nada de lo que hagas ahí es real.

## 2. Publicarla gratis con GitHub Pages

1. En el repositorio entra a **Settings → Pages**.
2. En **Source** elige **Deploy from a branch**, rama `main`, carpeta `/ (root)`, y guarda.
3. En unos minutos queda en `https://karvenri-svg.github.io/NOMBRE-DEL-REPOSITORIO/`.

Con una cuenta gratis de GitHub, Pages solo funciona en repositorios públicos. No pasa nada: el código y los textos son públicos, pero los videos, archivos, alumnos y dudas viven en Supabase y están protegidos.

## 3. Activar alumnos reales (Supabase)

1. Crea una cuenta y un proyecto en [supabase.com](https://supabase.com). El plan gratuito alcanza para empezar; revisa sus límites actuales en la página de precios.
2. Abre `supabase/schema.sql`, cambia `TU_CORREO@gmail.com` por tu correo y córrelo en **SQL Editor → New query → Run**.
3. En **Authentication → URL Configuration**, pon en **Site URL** la dirección de tu GitHub Pages.
4. En **Settings → API** copia la **Project URL** y la **anon public key**, y pégalas en `config.js`.
5. En **Storage → archivos**, crea la carpeta `ia-excel` y sube ahí los 7 archivos de Excel con los mismos nombres que aparecen en `contenido.js`.
6. Entra a la página con tu correo: verás **Panel** en el menú.

**Correos de inicio de sesión:** Supabase manda los enlaces con un servidor de correo de prueba que tiene un límite bajo de envíos por hora. Antes del lanzamiento, configura un SMTP propio en **Authentication → Emails → SMTP Settings**. Hay servicios con plan gratuito, como Brevo.

## 4. El día a día

- **Alguien paga:** Panel → *Alumnos y pagos* → escribe su correo, elige el curso y da clic en **Activar curso**. Pídele que entre con ese mismo correo.
- **Subir una clase:** sube el video a YouTube como **No listado**, luego Panel → *Videos* → elige la clase y pega el enlace. Solo los alumnos con acceso ven el enlace dentro de la página. Aun así, quien lo tenga podría compartirlo; si eso te preocupa, más adelante se puede pasar a un servicio de video privado.
- **Responder dudas:** Panel → *Dudas*. Tu respuesta aparece dentro de la clase.
- **Ver cómo va:** Panel → *Estadísticas*: visitas por día, páginas más vistas, alumnos registrados y activos, y clases vistas.

## 5. Cambiar textos, precios o diapositivas

Todo está en `contenido.js`. Puedes editarlo desde GitHub (abre el archivo → lápiz → edita → **Commit changes**). La página se actualiza sola en unos minutos.

- **Precio:** cambia `precio: "990 MXN"`.
- **WhatsApp:** escribe tu número en `whatsapp: ""` y aparece el botón para escribirte.
- **Diapositivas:** cada clase empieza en una diapositiva `portada` con `etiqueta: "Clase N"`. Las que siguen pertenecen a esa clase.

## Pendiente para una siguiente versión

- Activar el curso automáticamente cuando Mercado Pago confirme el pago. Por ahora lo activas tú desde el panel.
- Grabaciones de las sesiones en vivo: ya hay 4 lugares listos en el curso "IA + Excel con grupo en vivo". Se agregan desde *Videos*.
