/*
  CONTENIDO DE LA PÁGINA
  ----------------------
  Aquí vive todo el texto público: cursos, precios, temarios y diapositivas.
  Lo privado (videos y archivos) NO va aquí: se guarda en Supabase y solo
  lo ven los alumnos con acceso. Para cambiar algo,
  edita el texto entre comillas y guarda. No hace falta tocar index.html.

  Tipos de diapositiva disponibles (campo "t"):
    portada  -> titulo, sub, etiqueta
    idea     -> titulo, texto            (una idea grande)
    lista    -> titulo, items[]          (viñetas)
    pasos    -> titulo, items[]          (pasos numerados)
    formula  -> titulo, prompt, formula, nota
    reto     -> titulo, texto            (reto opcional de 5 minutos)
    tarjetas -> titulo, items[{h, p, precio}]
    cierre   -> titulo, texto
*/

window.PERFIL = {
  nombre: "Karla Vargas Bautista",
  titulo: "Técnica en Informática · Cursos de Excel e IA",
  // Escribe tu número de WhatsApp entre las comillas, por ejemplo "55 1234 5678".
  whatsapp: "",
  instagram: "https://www.instagram.com/karlabautivar/",
  facebook: "https://www.facebook.com/share/1KqYZRcu8G/"
};

window.PRESENTACIONES = [
  {
    id: "portafolio",
    nombre: "Portafolio y cursos",
    para: "Para mandar a clientes por WhatsApp o Facebook",
    slides: [
      { t: "portada", etiqueta: "Portafolio 2027", titulo: "Aprende a usar la IA en tu trabajo, sin complicarte", sub: "Cursos de IA y Excel pensados para gente que trabaja" },
      { t: "idea", titulo: "Quién soy", texto: "Soy Karla Vargas Bautista, Técnica en Informática. Desde 2024 doy cursos de Excel en línea por Zoom a estudiantes y profesionistas. Ahora sumo la inteligencia artificial para que hagas en minutos lo que antes te tomaba horas." },
      { t: "lista", titulo: "Cómo enseño", items: ["Clases cortas que puedes ver en el celular", "Sin tareas obligatorias: cada clase deja un reto opcional de 5 minutos", "Solo necesitas Excel y ChatGPT gratis", "Ejemplos de oficina reales: pedidos, clientes, ventas y gastos", "Te respondo dudas por WhatsApp"] },
      { t: "tarjetas", titulo: "Mis cursos", items: [
        { h: "IA desde cero", p: "7 clases cortas para empezar a usar ChatGPT en tu día a día: correos, resúmenes, archivos y fotos.", precio: "Gratis" },
        { h: "IA + Excel", p: "8 clases para que la IA te haga fórmulas, limpie bases, arme reportes y automatice tareas.", precio: "990 MXN" },
        { h: "IA + Excel con grupo en vivo", p: "El curso completo más 4 sesiones en vivo por Zoom los sábados y grupo de WhatsApp.", precio: "1,990 MXN" }
      ] },
      { t: "lista", titulo: "Qué vas a poder hacer con IA + Excel", items: ["Pedirle a la IA la fórmula exacta que necesitas", "Entender fórmulas que heredaste y encontrar errores", "Limpiar una base de 1,000 clientes en minutos", "Responder las preguntas de tu jefe con tablas dinámicas", "Encontrar fugas de dinero en un archivo de gastos", "Terminar con tu propio dashboard de ventas"] },
      { t: "pasos", titulo: "Cómo inscribirte", items: ["Mándame mensaje por Facebook o WhatsApp", "Te envío el link de pago de Mercado Pago (tarjeta, transferencia o efectivo)", "Recibes por correo la carpeta del curso con videos y archivos", "Empiezas cuando quieras, a tu ritmo"] },
      { t: "cierre", titulo: "¿Empezamos?", texto: "Escríbeme y te mando el Curso 1 gratis para que conozcas mi forma de enseñar." }
    ]
  },
  {
    id: "curso-1",
    nombre: "Curso 1 · IA desde cero",
    para: "7 clases · para grabar o presentar en vivo",
    slides: [
      { t: "portada", etiqueta: "Curso 1", titulo: "IA desde cero", sub: "Usa la inteligencia artificial en tu trabajo desde hoy" },

      { t: "portada", etiqueta: "Clase 1", titulo: "Qué es la IA y qué no es", sub: "12 minutos" },
      { t: "idea", titulo: "La IA predice, no sabe", texto: "La IA escribe la palabra más probable que sigue. Por eso redacta muy bien, pero a veces inventa datos con mucha seguridad." },
      { t: "lista", titulo: "Mitos", items: ["No piensa como una persona", "No sabe todo lo que pasa hoy", "No te quita el trabajo si aprendes a usarla"] },
      { t: "idea", titulo: "Regla de oro", texto: "La IA es un becario muy rápido: hace el borrador, tú revisas y firmas." },
      { t: "reto", titulo: "Reto de 5 minutos", texto: "Hazle a ChatGPT una pregunta de tu trabajo y revisa si algo suena inventado." },

      { t: "portada", etiqueta: "Clase 2", titulo: "Tu herramienta: ChatGPT gratis", sub: "12 minutos" },
      { t: "pasos", titulo: "Déjalo listo", items: ["Crea tu cuenta gratis con tu correo", "Instala la app en tu celular", "Conoce la pantalla: dónde escribir, dónde ver tus chats y cómo subir archivos"] },
      { t: "idea", titulo: "¿Y las demás IAs?", texto: "Claude, Gemini y Copilot hacen cosas parecidas. Si ya usas alguna, sirve igual. En el curso usamos solo ChatGPT gratis." },
      { t: "reto", titulo: "Reto de 5 minutos", texto: "Instala la app y hazle tu primera pregunta." },

      { t: "portada", etiqueta: "Clase 3", titulo: "Prompts que sí funcionan", sub: "20 minutos" },
      { t: "pasos", titulo: "La fórmula de 4 partes", items: ["Rol: \"Eres asistente administrativa\"", "Contexto: \"Mi jefe me pidió el reporte para el viernes y el proveedor no me ha mandado los datos\"", "Tarea: \"Escribe un correo pidiendo pasarlo al lunes\"", "Formato: \"Máximo 5 líneas, tono profesional pero cercano\""] },
      { t: "lista", titulo: "Trucos", items: ["Pide cambios en el mismo chat: \"más corto\", \"menos formal\"", "Pídele 3 opciones y elige", "Dile que te haga preguntas antes de responder"] },
      { t: "reto", titulo: "Reto de 5 minutos", texto: "Reescribe con la fórmula un solo prompt, por ejemplo \"haz un resumen\"." },

      { t: "portada", etiqueta: "Clase 4", titulo: "IA en el día a día", sub: "18 minutos" },
      { t: "lista", titulo: "5 usos que te ahorran horas", items: ["Correos difíciles: cobrar sin perder al cliente", "Resúmenes: 5 puntos y tus pendientes", "Lluvia de ideas para promociones", "Traducciones con el tono correcto", "Planear tu semana con prioridades"] },
      { t: "reto", titulo: "Reto de 5 minutos", texto: "Redacta con IA un correo que tengas pendiente hoy." },

      { t: "portada", etiqueta: "Clase 5", titulo: "Trabajar con archivos y fotos", sub: "15 minutos" },
      { t: "lista", titulo: "Lo que puedes subir", items: ["Un PDF largo: pide 5 puntos y qué páginas leer", "Una foto de un ticket: pide la tabla de conceptos y montos", "Una foto del pizarrón: pide la minuta de la junta", "Notas desordenadas: pide un documento con títulos"] },
      { t: "reto", titulo: "Reto de 5 minutos", texto: "Toma foto a un ticket o documento y pide un resumen." },

      { t: "portada", etiqueta: "Clase 6", titulo: "Privacidad y uso responsable", sub: "10 minutos" },
      { t: "lista", titulo: "Nunca subas", items: ["Contraseñas", "Números de tarjeta o de cuenta", "Datos de clientes: nombres, teléfonos, RFC, CURP", "Contratos o finanzas confidenciales"] },
      { t: "idea", titulo: "Antes de subir, anonimiza", texto: "Cambia nombres por \"Cliente A\", quita cifras exactas y pregunta si tu empresa tiene una política de IA." },

      { t: "portada", etiqueta: "Clase 7", titulo: "Tu primera automatización", sub: "15 minutos" },
      { t: "pasos", titulo: "Crea tu prompt plantilla", items: ["Elige una tarea que repites cada semana", "Escribe el prompt con la fórmula de 4 partes", "Deja espacios para rellenar: [pega aquí tus notas]", "Guárdalo en las notas del celular"] },
      { t: "reto", titulo: "Reto de 5 minutos", texto: "Guarda tu prompt plantilla y úsalo la próxima vez." },
      { t: "cierre", titulo: "¿Y si tu tarea pesada es en Excel?", texto: "El siguiente paso es el curso IA + Excel." }
    ]
  },
  {
    id: "curso-2",
    nombre: "Curso 2 · IA + Excel",
    para: "8 clases · para grabar o presentar en vivo",
    slides: [
      { t: "portada", etiqueta: "Curso 2", titulo: "IA + Excel", sub: "Haz en 15 minutos lo que en Excel te toma toda la tarde" },

      { t: "portada", etiqueta: "Clase 1", titulo: "Pedirle fórmulas a la IA", sub: "22 minutos · 01_Formulas.xlsx" },
      { t: "idea", titulo: "El secreto: describe tus columnas", texto: "No necesitas memorizar fórmulas. Necesitas decirle a la IA en qué columna está cada dato." },
      { t: "formula", titulo: "Traer el precio del catálogo", prompt: "Hoja Pedidos: código en la columna D desde la fila 2. Hoja Catalogo: código en A y precio en D. Dame la fórmula para F2.", formula: "=BUSCARX(D2,Catalogo!A:A,Catalogo!D:D)", nota: "Pruébala en 3 filas antes de arrastrarla. Si tu Excel no tiene BUSCARX, pide la versión con BUSCARV." },
      { t: "formula", titulo: "Descuento con SI anidado", prompt: "10% si el total es mayor a 5,000; 5% si es mayor a 2,000; si no, 0.", formula: "=SI(G2>5000,G2*10%,SI(G2>2000,G2*5%,0))", nota: "Si tu Excel usa punto y coma, pídele la fórmula con ;" },
      { t: "reto", titulo: "Reto de 5 minutos", texto: "Pide la fórmula del precio, pégala en F2 y arrástrala." },

      { t: "portada", etiqueta: "Clase 2", titulo: "Entender fórmulas que heredaste", sub: "20 minutos · 02_Formulas_heredadas.xlsx" },
      { t: "pasos", titulo: "Cómo revisarlas", items: ["Copia la fórmula y pégala en ChatGPT", "Pide: \"explícamela como si se la contaras a un vendedor\"", "Pregunta: \"¿qué pasa cuando la arrastro hacia abajo?\"", "Corrige y compara el total antes y después"] },
      { t: "formula", titulo: "El error más común: el signo $", prompt: "¿Por qué casi nadie recibe bono?", formula: "Tasas!B2  →  Tasas!$B$2", nota: "Sin $, la referencia se mueve al arrastrar. El $ es como poner un alfiler en la celda." },
      { t: "reto", titulo: "Reto de 5 minutos", texto: "Copia la fórmula de F2 a ChatGPT y pídele que te la explique en palabras sencillas." },

      { t: "portada", etiqueta: "Clase 3", titulo: "Limpiar datos desordenados", sub: "28 minutos · 03_Clientes_sucios.xlsx" },
      { t: "lista", titulo: "Lo que vas a arreglar", items: ["Nombres en MAYÚSCULAS y con espacios de más", "Teléfonos en 5 formatos distintos", "CDMX escrito de 6 maneras", "Fechas guardadas como texto", "Clientes duplicados"] },
      { t: "formula", titulo: "Nombres limpios", prompt: "Quita espacios de más y pon cada nombre con mayúscula inicial.", formula: "=NOMPROPIO(ESPACIOS(B2))", nota: "Para correos: =MINUSC(ESPACIOS(C2))" },
      { t: "reto", titulo: "Reto de 5 minutos", texto: "Limpia solo la columna de nombres." },

      { t: "portada", etiqueta: "Clase 4", titulo: "Tablas dinámicas y gráficos", sub: "25 minutos · 04_Ventas_2026.xlsx" },
      { t: "lista", titulo: "Las 5 preguntas del jefe", items: ["¿Cuál fue el mejor mes?", "¿Qué región vende más y cuál menos?", "¿Quiénes son los 3 mejores vendedores?", "¿Qué categoría deja más dinero?", "¿Qué producto vendió más en el Sureste?"] },
      { t: "idea", titulo: "Qué gráfico usar", texto: "Barras para comparar. Líneas para ver una tendencia en el tiempo. Pastel solo si son 4 partes o menos." },
      { t: "reto", titulo: "Reto de 5 minutos", texto: "Una sola tabla dinámica: ¿cuál fue el mejor mes?" },

      { t: "portada", etiqueta: "Clase 5 · Bonus opcional", titulo: "La IA dentro de Excel", sub: "15 minutos" },
      { t: "idea", titulo: "Copilot y Gemini", texto: "Son asistentes dentro de Excel y Google Sheets. Requieren suscripción y no los necesitas para este curso: con ChatGPT gratis haces lo mismo copiando y pegando." },

      { t: "portada", etiqueta: "Clase 6", titulo: "Analizar un Excel con ChatGPT", sub: "25 minutos · 05_Gastos_pyme.xlsx" },
      { t: "pasos", titulo: "De datos a conclusiones", items: ["Sube el archivo y dale un rol: \"eres un contador\"", "Pide un resumen por categoría y por mes", "Pregunta: \"¿hay pagos duplicados?\"", "Verifica 2 números en Excel: la IA a veces suma mal"] },
      { t: "reto", titulo: "Reto de 5 minutos", texto: "Sube el archivo y pregunta si hay pagos duplicados." },

      { t: "portada", etiqueta: "Clase 7", titulo: "Automatizar con macros", sub: "25 minutos · 06_Reporte_semanal.xlsx" },
      { t: "pasos", titulo: "Tu macro sin programar", items: ["Guarda una copia como .xlsm", "Pídele a la IA el código con la lista de pasos", "Alt + F11 → Insertar → Módulo → pegar → F5", "Si sale un error, pega el mensaje en ChatGPT"] },
      { t: "idea", titulo: "Seguridad", texto: "Nunca ejecutes macros de archivos que no conoces. Prueba siempre en una copia." },
      { t: "reto", titulo: "Reto de 5 minutos", texto: "Una macro que solo ponga los encabezados en negritas con fondo azul." },

      { t: "portada", etiqueta: "Clase 8", titulo: "Tu dashboard de ventas", sub: "23 minutos · 04_Ventas_2026.xlsx" },
      { t: "pasos", titulo: "De punta a punta", items: ["Indicadores arriba: ventas, número de ventas, ticket promedio", "Ventas por mes, región y categoría", "Gráfico de líneas y de barras", "Ranking de vendedores", "3 conclusiones escritas con ayuda de la IA"] },
      { t: "reto", titulo: "Reto opcional", texto: "Arma el tuyo, o descarga 07_Dashboard_solucion.xlsx y cámbiale los datos por los tuyos." },
      { t: "cierre", titulo: "Lo lograste", texto: "Empezaste pidiendo una fórmula y terminas con un dashboard completo." }
    ]
  }
];

/*
  CURSOS
  ------
  "id" debe ser igual al que uses en Supabase (tabla cursos).
  "presentacion" es el id de la presentación de arriba que tiene las diapositivas
  de sus clases. Cada clase empieza en la diapositiva "portada" cuya etiqueta
  empieza con "Clase".
*/
window.CURSOS = [
  {
    id: "ia-desde-cero",
    nombre: "IA desde cero",
    gancho: "Empieza a usar ChatGPT en tu trabajo con 7 clases cortas.",
    precio: "Gratis",
    gratis: true,
    presentacion: "curso-1",
    incluye: ["7 clases en video (1 h 42 min en total)", "Diapositivas de cada clase", "Un reto opcional de 5 minutos por clase", "Guía de prompts"],
    archivos: {}
  },
  {
    id: "ia-excel",
    nombre: "IA + Excel",
    gancho: "Que la IA te haga fórmulas, limpie bases, arme reportes y automatice tareas.",
    precio: "990 MXN",
    precioAntes: "",
    presentacion: "curso-2",
    incluye: ["8 clases en video (más de 3 horas)", "7 archivos de Excel para practicar", "Diapositivas y prompts de cada clase", "Dudas respondidas dentro de cada clase", "Acceso de por vida"],
    // Archivos por número de clase (los archivos se suben a Supabase Storage en la carpeta ia-excel/).
    archivos: {
      1: ["01_Formulas.xlsx"], 2: ["02_Formulas_heredadas.xlsx"], 3: ["03_Clientes_sucios.xlsx"],
      4: ["04_Ventas_2026.xlsx"], 5: ["04_Ventas_2026.xlsx"], 6: ["05_Gastos_pyme.xlsx"],
      7: ["06_Reporte_semanal.xlsx"], 8: ["04_Ventas_2026.xlsx", "07_Dashboard_solucion.xlsx"]
    }
  },
  {
    id: "ia-excel-vivo",
    nombre: "IA + Excel con grupo en vivo",
    gancho: "Todo el curso IA + Excel más 4 sesiones en vivo por Zoom los sábados.",
    precio: "1,990 MXN",
    incluye: ["Todo lo del curso IA + Excel", "4 sesiones en vivo (sábados 19:00 a 21:00)", "Grabaciones de las sesiones en esta página", "Grupo de WhatsApp"],
    incluyeCursos: ["ia-excel"],
    sesiones: ["Sesión 1 · Fórmulas y dudas", "Sesión 2 · Limpieza y tablas dinámicas", "Sesión 3 · Análisis de gastos y macros", "Sesión 4 · Revisión de dashboards"],
    archivos: {}
  }
];
