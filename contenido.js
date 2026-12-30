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
  titulo: "Ingeniera en Sistemas Computacionales y Técnica en Informática",
  // Escribe tu número de WhatsApp entre las comillas, por ejemplo "55 1234 5678".
  whatsapp: "56 3626 4701",
  instagram: "https://www.instagram.com/karlabautivar/",
  facebook: "https://www.facebook.com/share/1KqYZRcu8G/"
};

/*
  PRECIOS DE LANZAMIENTO
  Se muestran hasta el último día indicado (año, mes, día). Después la página
  regresa sola al precio normal.
*/
window.LANZAMIENTO = { hasta: [2027, 1, 31], texto: "Precio de lanzamiento hasta el 31 de enero" };
const [lzA, lzM, lzD] = window.LANZAMIENTO.hasta;
window.LANZAMIENTO.activo = new Date() < new Date(lzA, lzM - 1, lzD + 1);
const precioLz = (lanzamiento, normal) => window.LANZAMIENTO.activo ? lanzamiento : normal;

window.PRESENTACIONES = [
  {
    id: "portafolio",
    nombre: "Portafolio y cursos",
    para: "Para mandar a clientes por WhatsApp",
    slides: [
      { t: "portada", etiqueta: "Excel + IA 2027", titulo: "Excel con IA para gente que trabaja", sub: "Cursos grabados, cortos y a tu ritmo" },
      { t: "idea", titulo: "Quién soy", texto: "Soy Karla Vargas Bautista, ingeniera en sistemas computacionales y técnica en informática, y estoy empezando en el mundo de los datos. Desde 2024 doy cursos de Excel en línea a estudiantes y profesionistas. Ahora sumo la inteligencia artificial para que hagas en minutos lo que antes te tomaba horas." },
      { t: "lista", titulo: "Cómo enseño", items: ["Clases grabadas y cortas que puedes ver en el celular", "Sin tareas obligatorias: cada clase deja un reto opcional de 5 minutos", "Usamos Copilot dentro de Excel, o la app gratis al lado, para que no te cueste más", "Ejemplos de oficina con datos inventados: pedidos, entregas, proveedores e inventario"] },
      { t: "tarjetas", titulo: "Cursos", items: [
        { h: "Clase muestra", p: "25 minutos: cómo tener la IA en tu Excel, una fórmula grande sin sabértela y un gráfico en un minuto.", precio: "$99" },
        { h: "Principiante", p: "6 clases (unos 60 min) para quien casi no ha usado Excel.", precio: precioLz("$299", "$399") },
        { h: "Intermedio", p: "8 clases (unas 3 h) para quien ya usa Excel en el trabajo. El curso fuerte.", precio: precioLz("$699", "$990") },
        { h: "Asesoría personalizada", p: "Una sesión en vivo solo contigo, para tus dudas o tu archivo.", precio: "$500" }
      ] },
      { t: "idea", titulo: "$200 de descuento", texto: "Si ya compraste Principiante, tienes $200 de descuento en el Intermedio o en una asesoría (en uno de los dos)." },
      { t: "lista", titulo: "Los 4 pilares", items: ["La IA no es mala: es una ayuda", "Entiende lo que necesitas antes de pedirlo", "Lee antes de usar, también el archivo que te pasan", "No compartas datos personales"] },
      { t: "pasos", titulo: "Cómo inscribirte", items: ["Mándame mensaje por WhatsApp", "Te envío el link de pago de Mercado Pago o los datos para transferencia", "Activo tu curso con tu correo", "Entras a esta página y empiezas cuando quieras"] },
      { t: "cierre", titulo: "¿Empezamos?", texto: "Escríbeme y empieza con la clase muestra." }
    ]
  },
  {
    id: "clase-muestra",
    nombre: "Clase muestra",
    para: "1 clase de 25 minutos",
    slides: [
      { t: "portada", etiqueta: "Clase muestra", titulo: "Excel + IA en 25 minutos", sub: "Tu primera fórmula y tu primer gráfico con IA" },
      { t: "portada", etiqueta: "Clase 1", titulo: "Excel + IA en 25 minutos", sub: "25 minutos · 01_Formulas.xlsx" },
      { t: "lista", titulo: "Cómo tener la IA en tu Excel", items: ["Copilot dentro de Excel viene con Microsoft 365 Personal, Familia o Premium, o con una cuenta de trabajo que lo incluya", "El archivo debe estar en OneDrive con el Autoguardado encendido", "Dale formato de tabla a tus datos: así la IA los entiende mejor", "¿No tienes el botón? Usa la app gratis de Copilot al lado de Excel"] },
      { t: "formula", titulo: "Una fórmula grande sin sabértela", prompt: "Hoja Pedidos: SKU en la columna E desde la fila 2. Hoja Catalogo: SKU en A y Precio lista en E. Dame la fórmula para traer el precio.", formula: "=BUSCARX(E2,Catalogo!A:A,Catalogo!E:E)", nota: "Revísala en 3 filas antes de arrastrarla: lee antes de usar." },
      { t: "idea", titulo: "Un gráfico en un minuto", texto: "Pídele un resumen por categoría y un gráfico de barras. Luego revisa que los totales cuadren." },
      { t: "reto", titulo: "Reto de 5 minutos", texto: "Pide la fórmula del precio con tus palabras y compárala con la de la clase." },
      { t: "cierre", titulo: "Qué sigue", texto: "Principiante si casi no usas Excel; Intermedio si ya lo usas en el trabajo." }
    ]
  },
  {
    id: "principiante",
    nombre: "Excel + IA Principiante",
    para: "6 clases · unos 60 minutos",
    slides: [
      { t: "portada", etiqueta: "Principiante", titulo: "Excel + IA Principiante", sub: "Para quien casi no ha usado Excel" },

      { t: "portada", etiqueta: "Clase 1", titulo: "Conoce Excel", sub: "La pantalla, la cinta de opciones y guardar en OneDrive" },
      { t: "lista", titulo: "Lo que vas a ver", items: ["La pantalla y la cinta de opciones", "Crear un archivo nuevo", "Guardarlo en OneDrive"] },
      { t: "reto", titulo: "Reto de 5 minutos", texto: "Crea y guarda tu primer archivo." },

      { t: "portada", etiqueta: "Clase 2", titulo: "Hojas, filas y columnas", sub: "Ordena tu archivo" },
      { t: "lista", titulo: "Lo que vas a ver", items: ["Crear, renombrar, mover y ocultar hojas", "Inmovilizar la primera fila para no perder los títulos"] },
      { t: "reto", titulo: "Reto de 5 minutos", texto: "Organiza un archivo en 3 hojas." },

      { t: "portada", etiqueta: "Clase 3", titulo: "Formato y tablas", sub: "Lo que la IA necesita para entender tus datos" },
      { t: "idea", titulo: "Dale formato de tabla", texto: "Una lista con formato de tabla es más fácil de leer para ti y para la IA." },
      { t: "reto", titulo: "Reto de 5 minutos", texto: "Convierte una lista en tabla." },

      { t: "portada", etiqueta: "Clase 4", titulo: "Imprimir y compartir", sub: "Sin que se corte la hoja" },
      { t: "lista", titulo: "Lo que vas a ver", items: ["Imprimir sin que se corte", "Guardar como PDF", "Compartir por link"] },
      { t: "reto", titulo: "Reto de 5 minutos", texto: "Guarda una hoja como PDF." },

      { t: "portada", etiqueta: "Clase 5", titulo: "Tu IA lista en Excel", sub: "Dónde está el botón y cómo pedirle las cosas" },
      { t: "lista", titulo: "Lo que vas a ver", items: ["Activar Copilot y encontrar el botón", "La versión gratis al lado de Excel", "Cómo pedirle las cosas con tus palabras"] },
      { t: "reto", titulo: "Reto de 5 minutos", texto: "Hazle una pregunta sobre tu archivo." },

      { t: "portada", etiqueta: "Clase 6", titulo: "Las 4 reglas", sub: "Los 4 pilares con ejemplos de errores reales de la IA" },
      { t: "lista", titulo: "Los 4 pilares", items: ["La IA no es mala: es una ayuda. Hace el trabajo pesado; tú decides", "Entiende lo que necesitas antes de pedirlo", "Lee antes de usar: revisa lo que te entrega", "No compartas datos personales: ni de clientes, ni contraseñas, ni cuentas"] },
      { t: "cierre", titulo: "Lo lograste", texto: "Ya sabes moverte en Excel y pedirle ayuda a la IA. El siguiente paso es el Intermedio." }
    ]
  },
  {
    id: "intermedio",
    nombre: "Excel + IA Intermedio",
    para: "8 clases · unas 3 horas",
    slides: [
      { t: "portada", etiqueta: "Intermedio", titulo: "Excel + IA Intermedio", sub: "Para quien ya usa Excel en el trabajo" },

      { t: "portada", etiqueta: "Clase 1", titulo: "Fórmulas que sí sirven", sub: "01_Formulas.xlsx" },
      { t: "idea", titulo: "Describe tus columnas", texto: "No necesitas memorizar fórmulas. Dile a la IA en qué columna está cada dato y qué quieres que pase." },
      { t: "formula", titulo: "Descuento con SI anidado", prompt: "10% si el total es mayor a 5,000; 5% si es mayor a 2,000; si no, 0.", formula: "=SI(G2>5000,G2*10%,SI(G2>2000,G2*5%,0))", nota: "Compruébala con un total que sepas cuánto debe dar." },
      { t: "idea", titulo: "Sumar con varias condiciones", texto: "Con SUMAR.SI.CONJUNTO pides, por ejemplo, el total de un cliente en un mes. Pídelo con palabras y revisa el resultado con un filtro." },

      { t: "portada", etiqueta: "Clase 2", titulo: "Lee el archivo que te pasaron", sub: "02_Formulas_heredadas.xlsx" },
      { t: "pasos", titulo: "Cómo revisarlo", items: ["Pídele a la IA que te explique qué hace cada parte", "Busca dónde están los errores", "Corrige y compara el total antes y después"] },

      { t: "portada", etiqueta: "Clase 3", titulo: "Limpia tus datos", sub: "03_Clientes_sucios.xlsx" },
      { t: "lista", titulo: "Lo que vas a arreglar", items: ["Nombres, teléfonos, fechas y montos mal escritos", "Duplicados", "Celdas vacías"] },

      { t: "portada", etiqueta: "Clase 4", titulo: "Tablas dinámicas", sub: "Resúmenes que contestan las preguntas del jefe" },
      { t: "idea", titulo: "Una pregunta, una tabla", texto: "Cada tabla dinámica contesta una pregunta: cuál fue el mejor mes, qué proveedor entrega tarde, qué producto se agota." },

      { t: "portada", etiqueta: "Clase 5", titulo: "Gráficos que se entienden", sub: "Elegir el gráfico correcto y presentarlo limpio" },
      { t: "idea", titulo: "Qué gráfico usar", texto: "Barras para comparar. Líneas para ver un cambio en el tiempo. Pastel solo si son pocas partes." },

      { t: "portada", etiqueta: "Clase 6", titulo: "Alertas con color", sub: "Formato condicional" },
      { t: "lista", titulo: "Lo que vas a marcar", items: ["Vencidos en rojo", "Duplicados", "Metas cumplidas"] },

      { t: "portada", etiqueta: "Clase 7", titulo: "Manda tu reporte por correo", sub: "Excel + Outlook" },
      { t: "lista", titulo: "Lo que vas a ver", items: ["La IA redacta el correo de tu reporte", "La IA resume las respuestas que te llegan"] },

      { t: "portada", etiqueta: "Clase 8", titulo: "Proyecto: tu reporte de una hoja", sub: "De punta a punta" },
      { t: "pasos", titulo: "Tu reporte", items: ["Limpiar los datos", "Resumirlos con una tabla dinámica", "Graficarlos", "Mandarlo por correo"] },
      { t: "cierre", titulo: "Lo lograste", texto: "Empezaste pidiendo una fórmula y terminas con un reporte que mandas a tu jefe." }
    ]
  },
  {
    id: "avanzado",
    nombre: "Excel + IA Avanzado (próximamente)",
    para: "Tareas que se hacen solas y dashboards",
    slides: [
      { t: "portada", etiqueta: "Avanzado · próximamente", titulo: "Excel + IA Avanzado", sub: "Para quien quiere que las tareas se hagan solas y presentar dashboards" },
      { t: "portada", etiqueta: "Clase 1", titulo: "Tareas que se hacen solas", sub: "Reglas de correo, Power Automate y Apps Script" },
      { t: "portada", etiqueta: "Clase 2", titulo: "Macros que te escribe la IA", sub: "Y cómo revisarlas" },
      { t: "portada", etiqueta: "Clase 3", titulo: "Correos automáticos", sub: "Reportes que se mandan solos cada semana" },
      { t: "portada", etiqueta: "Clase 4", titulo: "Dashboards para presentar", sub: "Excel, Data Studio y Power BI Desktop" }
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
  "servicio: true"     -> no es curso con clases (la asesoría).
  "abre: [año, mes, día]" -> muestra "Abre el ..." y desde ese día dice "Ya disponible".
  "proximamente: true" -> se muestra, pero todavía no se vende.
  Precios vigentes: docs/temario-vigente.md (29 dic 2026).
*/
window.CURSOS = [
  {
    id: "clase-muestra",
    nombre: "Clase muestra",
    abre: [2027, 1, 4],
    gancho: "En 25 minutos: la IA en tu Excel, una fórmula grande sin sabértela y un gráfico en un minuto.",
    precio: "$99",
    presentacion: "clase-muestra",
    incluye: ["1 clase en video de 25 minutos", "1 hora de dudas en vivo y en grupo (fecha por confirmar)", "Archivo de práctica 01_Formulas.xlsx", "Diapositivas de la clase"],
    archivos: { 1: ["01_Formulas.xlsx"] }
  },
  {
    id: "principiante",
    nombre: "Excel + IA Principiante",
    abre: [2027, 1, 11],
    gancho: "Para quien casi no ha usado Excel: muévete en Excel y deja tu IA lista.",
    precio: precioLz("$299", "$399"),
    precioNormal: "$399",
    presentacion: "principiante",
    incluye: ["6 clases en video (unos 60 minutos)", "Un reto opcional de 5 minutos por clase", "Diapositivas de cada clase", "Dudas respondidas dentro de cada clase"],
    archivos: {}
  },
  {
    id: "intermedio",
    nombre: "Excel + IA Intermedio",
    abre: [2027, 1, 18],
    gancho: "Para quien ya usa Excel en el trabajo: fórmulas, limpieza, tablas dinámicas, gráficos y tu reporte por correo.",
    precio: precioLz("$699", "$990"),
    precioNormal: "$990",
    presentacion: "intermedio",
    incluye: ["8 clases en video (unas 3 horas)", "Constancia al entregar tu proyecto final", "Archivos de Excel para practicar", "Diapositivas de cada clase", "Dudas respondidas dentro de cada clase", "$200 de descuento si ya compraste Principiante"],
    archivos: { 1: ["01_Formulas.xlsx"], 2: ["02_Formulas_heredadas.xlsx"], 3: ["03_Clientes_sucios.xlsx"] }
  },
  {
    id: "asesoria",
    nombre: "Asesoría personalizada",
    gancho: "Una sesión en vivo solo contigo, para tus dudas o tu archivo.",
    precio: "$500 cada una",
    servicio: true,
    incluye: ["Sesión en vivo, uno a uno", "Para quien la pida, cuando la necesite", "$200 de descuento si ya compraste Principiante (en el Intermedio o en una asesoría, no en los dos)"],
    archivos: {}
  },
  {
    id: "avanzado",
    nombre: "Excel + IA Avanzado",
    gancho: "Tareas que se hacen solas y dashboards para presentar.",
    precio: "Próximamente",
    proximamente: true,
    presentacion: "avanzado",
    incluye: ["Reglas de correo, Power Automate y Apps Script", "Macros que te escribe la IA", "Dashboards en Excel, Data Studio y Power BI Desktop"],
    archivos: {}
  }
];

/* Sección "¿Por qué tomar mis clases?" del inicio. */
window.POR_QUE = [
  { h: "Aprendes a revisar, no solo a copiar.", p: "La IA te da la fórmula; yo te enseño a comprobar que está bien." },
  { h: "Ejemplos de oficina.", p: "Pedidos, entregas, proveedores e inventario, con datos inventados." },
  { h: "Hecho para quien trabaja.", p: "Clases cortas que ves en el celular, sin tareas obligatorias." },
  { h: "No pagas programas de más.", p: "Si no tienes Copilot dentro de Excel, usas la app gratis al lado." },
  { h: "No te quedas con dudas.", p: "Yo te respondo dentro de cada clase." },
  { h: "Terminas con algo que mostrar.", p: "En Intermedio haces un reporte completo y recibes tu constancia." }
];

/* Sección de la constancia. Para quitarla, borra este bloque. */
window.CONSTANCIA = {
  titulo: "Una constancia para tu currículum",
  texto: "En Excel + IA Intermedio recibes tu constancia al entregar el proyecto de la clase 8: un reporte de una hoja hecho por ti.",
  puntos: ["Lleva tu nombre, el curso, las horas y los temas", "Tiene fecha, mi firma y un folio", "Tu reporte también te sirve como muestra de lo que sabes hacer"],
  nota: "Es una constancia emitida por mí. No es un certificado oficial ni de Microsoft."
};
