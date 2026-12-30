/* Página de cursos con membresía. Sin dependencias salvo supabase-js. */
{
const C = window.CONFIG || {}, P = window.PERFIL || {}, DECKS = window.PRESENTACIONES || [], CURSOS = window.CURSOS || [];
const app = document.getElementById('app');
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const toast = msg => { document.querySelectorAll('.toast').forEach(x => x.remove()); const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 3200); };
const curso = id => CURSOS.find(c => c.id === id);
const deck = id => DECKS.find(d => d.id === id);
const fecha = d => new Date(d).toLocaleDateString('es-MX', { day: 'numeric', month: 'short' });
const hoyKey = d => { const x = new Date(d); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); };

/* Clases de un curso: se arman a partir de las diapositivas. */
function lecciones(c) {
  if (c.sesiones) return c.sesiones.map((t, i) => ({ n: i + 1, titulo: t, sub: 'Grabación de la sesión en vivo', slides: [] }));
  const d = deck(c.presentacion); if (!d) return [];
  const out = [];
  d.slides.forEach(s => {
    if (s.t === 'portada' && /^Clase \d/.test(s.etiqueta || '')) out.push({ n: out.length + 1, titulo: s.titulo, sub: s.sub || '', slides: [s] });
    else if (out.length) out[out.length - 1].slides.push(s);
  });
  return out;
}
const expand = ids => { const s = new Set(ids); CURSOS.forEach(c => { if (s.has(c.id)) (c.incluyeCursos || []).forEach(x => s.add(x)); if (c.gratis) s.add(c.id); }); return s; };

/* ---------- Datos: modo demostración (navegador) ---------- */
function demoAPI() {
  const KEY = 'kv_demo_v1';
  const seed = () => {
    const now = Date.now(), day = 864e5, vis = [];
    const rutas = ['inicio', 'curso-intermedio', 'curso-clase-muestra', 'c-clase-muestra-1', 'c-intermedio-1', 'c-intermedio-3', 'mis-cursos', 'presentacion'];
    for (let i = 29; i >= 0; i--) { const n = 6 + ((i * 7) % 11) + (i < 10 ? 8 : 0); for (let k = 0; k < n; k++) vis.push({ ruta: rutas[(i + k) % rutas.length], email: k % 3 ? null : 'ana@ejemplo.com', creado: now - i * day - k * 3e5 }); }
    return {
      user: null,
      alumnos: [{ email: 'ana@ejemplo.com', nombre: 'Ana López', creado: now - 20 * day, ultimo: now - day }, { email: 'luis@ejemplo.com', nombre: 'Luis Pérez', creado: now - 9 * day, ultimo: now - 3 * day }, { email: 'sofia@ejemplo.com', nombre: 'Sofía Ruiz', creado: now - 2 * day, ultimo: now - 2 * day }],
      inscripciones: [{ email: 'ana@ejemplo.com', curso_id: 'intermedio', creado: now - 20 * day }, { email: 'luis@ejemplo.com', curso_id: 'principiante', creado: now - 9 * day }],
      dudas: [
        { id: 1, curso_id: 'intermedio', leccion: 1, email: 'ana@ejemplo.com', nombre: 'Ana López', pregunta: 'Mi Excel no tiene BUSCARX, ¿qué uso?', respuesta: 'Pídele a Copilot la misma fórmula con BUSCARV y dile en qué columna está cada dato. Funciona igual.', creado: now - 5 * day },
        { id: 2, curso_id: 'intermedio', leccion: 3, email: 'luis@ejemplo.com', nombre: 'Luis Pérez', pregunta: '¿Puedo limpiar los teléfonos sin fórmulas?', respuesta: '', creado: now - day }
      ],
      progreso: { 'ana@ejemplo.com': ['intermedio:1', 'intermedio:2'] },
      videos: {}, visitas: vis
    };
  };
  let db; try { db = JSON.parse(localStorage.getItem(KEY)) || seed(); } catch (e) { db = seed(); }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) {} };
  const me = () => db.user;
  return {
    demo: true,
    async session() { return me(); },
    async loginDemo(role) {
      db.user = role === 'admin' ? { email: 'admin@demo', nombre: 'Karla (administradora)', admin: true } : role === 'ana' ? { email: 'ana@ejemplo.com', nombre: 'Ana López' } : { email: 'sofia@ejemplo.com', nombre: 'Sofía Ruiz' };
      const a = db.alumnos.find(x => x.email === db.user.email); if (a) a.ultimo = Date.now(); save(); return db.user;
    },
    async loginEmail(email) {
      db.user = { email, nombre: email.split('@')[0] };
      if (!db.alumnos.find(x => x.email === email)) db.alumnos.push({ email, nombre: db.user.nombre, creado: Date.now(), ultimo: Date.now() });
      save(); return { directo: true };
    },
    async logout() { db.user = null; save(); },
    async access() { const u = me(); if (!u) return new Set(); if (u.admin) return new Set(CURSOS.map(c => c.id)); return expand(db.inscripciones.filter(i => i.email === u.email).map(i => i.curso_id)); },
    async video(c, n) { return db.videos[c + ':' + n] || ''; },
    async fileUrl() { return null; },
    async progress() { const u = me(); return new Set(u ? (db.progreso[u.email] || []) : []); },
    async mark(c, n, on) { const u = me(); const l = new Set(db.progreso[u.email] || []); on ? l.add(c + ':' + n) : l.delete(c + ':' + n); db.progreso[u.email] = [...l]; save(); },
    async dudas(c, n) { return db.dudas.filter(d => d.curso_id === c && d.leccion === n).sort((a, b) => a.creado - b.creado); },
    async ask(c, n, texto) { const u = me(); db.dudas.push({ id: Date.now(), curso_id: c, leccion: n, email: u.email, nombre: u.nombre, pregunta: texto, respuesta: '', creado: Date.now() }); save(); },
    async track(ruta) { const u = me(); db.visitas.push({ ruta, email: u ? u.email : null, creado: Date.now() }); if (db.visitas.length > 5000) db.visitas.splice(0, 1000); save(); },
    /* administración */
    async alumnos() { return db.alumnos.map(a => ({ ...a, cursos: db.inscripciones.filter(i => i.email === a.email).map(i => i.curso_id) })).sort((a, b) => b.creado - a.creado); },
    async grant(email, c) { if (!db.alumnos.find(x => x.email === email)) db.alumnos.push({ email, nombre: '', creado: Date.now(), ultimo: null }); if (!db.inscripciones.find(i => i.email === email && i.curso_id === c)) db.inscripciones.push({ email, curso_id: c, creado: Date.now() }); save(); },
    async revoke(email, c) { db.inscripciones = db.inscripciones.filter(i => !(i.email === email && i.curso_id === c)); save(); },
    async todasDudas() { return [...db.dudas].sort((a, b) => b.creado - a.creado); },
    async answer(id, texto) { const d = db.dudas.find(x => x.id === id); if (d) d.respuesta = texto; save(); },
    async visitas() { return db.visitas; },
    async todosProgresos() { return Object.entries(db.progreso).flatMap(([email, l]) => l.map(k => ({ email, clave: k }))); },
    async setVideo(c, n, url) { db.videos[c + ':' + n] = url; save(); }
  };
}

/* ---------- Datos: Supabase (modo real) ---------- */
function supaAPI() {
  const sb = window.supabase.createClient(C.SUPABASE_URL, C.SUPABASE_ANON_KEY);
  let cache = null;
  const me = async () => {
    if (cache) return cache;
    const { data } = await sb.auth.getSession(); const u = data.session && data.session.user; if (!u) return null;
    const { data: adm } = await sb.rpc('is_admin');
    cache = { id: u.id, email: u.email, nombre: (u.user_metadata && u.user_metadata.nombre) || u.email.split('@')[0], admin: !!adm };
    await sb.from('alumnos').upsert({ email: u.email, nombre: cache.nombre, ultimo: new Date().toISOString() }, { onConflict: 'email' });
    return cache;
  };
  sb.auth.onAuthStateChange(() => { cache = null; });
  const ms = r => (r ? new Date(r).getTime() : null);
  return {
    demo: false,
    session: me,
    async loginEmail(email) {
      const { error } = await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: location.origin + location.pathname } });
      if (error) throw error; return { directo: false };
    },
    async logout() { await sb.auth.signOut(); cache = null; },
    async access() {
      const u = await me(); if (!u) return new Set(); if (u.admin) return new Set(CURSOS.map(c => c.id));
      const { data } = await sb.from('inscripciones').select('curso_id').eq('email', u.email);
      return expand((data || []).map(r => r.curso_id));
    },
    async video(c, n) { const { data } = await sb.from('videos').select('url').eq('curso_id', c).eq('leccion', n).maybeSingle(); return data ? data.url : ''; },
    async fileUrl(c, name) { const { data } = await sb.storage.from('archivos').createSignedUrl(c + '/' + name, 3600, { download: name }); return data ? data.signedUrl : null; },
    async progress() { const u = await me(); if (!u) return new Set(); const { data } = await sb.from('progreso').select('clave').eq('email', u.email); return new Set((data || []).map(r => r.clave)); },
    async mark(c, n, on) { const u = await me(); const clave = c + ':' + n; if (on) await sb.from('progreso').upsert({ email: u.email, clave }, { onConflict: 'email,clave' }); else await sb.from('progreso').delete().eq('email', u.email).eq('clave', clave); },
    async dudas(c, n) { const { data } = await sb.from('dudas').select('*').eq('curso_id', c).eq('leccion', n).order('creado'); return (data || []).map(d => ({ ...d, creado: ms(d.creado) })); },
    async ask(c, n, texto) { const u = await me(); const { error } = await sb.from('dudas').insert({ curso_id: c, leccion: n, email: u.email, nombre: u.nombre, pregunta: texto }); if (error) throw error; },
    async track(ruta) { const u = cache; await sb.from('visitas').insert({ ruta, email: u ? u.email : null }); },
    async alumnos() {
      const [{ data: a }, { data: i }] = await Promise.all([sb.from('alumnos').select('*'), sb.from('inscripciones').select('*')]);
      const map = new Map((a || []).map(x => [x.email, { ...x, creado: ms(x.creado), ultimo: ms(x.ultimo), cursos: [] }]));
      (i || []).forEach(r => { if (!map.has(r.email)) map.set(r.email, { email: r.email, nombre: '', creado: ms(r.creado), ultimo: null, cursos: [] }); map.get(r.email).cursos.push(r.curso_id); });
      return [...map.values()].sort((x, y) => (y.creado || 0) - (x.creado || 0));
    },
    async grant(email, c) { const { error } = await sb.from('inscripciones').upsert({ email, curso_id: c }, { onConflict: 'email,curso_id' }); if (error) throw error; },
    async revoke(email, c) { await sb.from('inscripciones').delete().eq('email', email).eq('curso_id', c); },
    async todasDudas() { const { data } = await sb.from('dudas').select('*').order('creado', { ascending: false }).limit(300); return (data || []).map(d => ({ ...d, creado: ms(d.creado) })); },
    async answer(id, texto) { const { error } = await sb.from('dudas').update({ respuesta: texto, respondida: new Date().toISOString() }).eq('id', id); if (error) throw error; },
    async visitas() { const desde = new Date(Date.now() - 30 * 864e5).toISOString(); const { data } = await sb.from('visitas').select('ruta,email,creado').gte('creado', desde).limit(20000); return (data || []).map(v => ({ ...v, creado: ms(v.creado) })); },
    async todosProgresos() { const { data } = await sb.from('progreso').select('email,clave').limit(20000); return data || []; },
    async setVideo(c, n, url) { const { error } = await sb.from('videos').upsert({ curso_id: c, leccion: n, url }, { onConflict: 'curso_id,leccion' }); if (error) throw error; }
  };
}

const API = (C.SUPABASE_URL && C.SUPABASE_ANON_KEY && window.supabase) ? supaAPI() : demoAPI();
// En la dirección pública, sin Supabase, no se muestran las cuentas de prueba.
const SIN_ALUMNOS = API.demo && location.hostname.endsWith('.github.io');
if (API.demo && !SIN_ALUMNOS) document.getElementById('demo').hidden = false;

/* ---------- Piezas comunes ---------- */
const waNum = String(P.whatsapp || '').replace(/\D/g, '');
const contacto = (txt) => waNum
  ? `<a class="btn ac" href="https://wa.me/52${waNum}?text=${encodeURIComponent(txt)}">Escríbeme por WhatsApp</a> <span class="mute small">WhatsApp: ${esc(P.whatsapp)}</span>`
  : `<span class="btn ac" style="cursor:default">Escríbeme por WhatsApp</span> <span class="mute small">Falta el número en contenido.js</span>`;

function slideHTML(s) {
  const tag = s.etiqueta ? `<span class="tag">${esc(s.etiqueta)}</span>` : '';
  const li = (a, o) => `<${o}>${(a || []).map(x => `<li>${esc(x)}</li>`).join('')}</${o}>`;
  let body = '';
  switch (s.t) {
    case 'portada': body = `${tag}<h3>${esc(s.titulo)}</h3>${s.sub ? `<p>${esc(s.sub)}</p>` : ''}`; break;
    case 'lista': body = `<h3>${esc(s.titulo)}</h3>${li(s.items, 'ul')}`; break;
    case 'pasos': body = `<h3>${esc(s.titulo)}</h3>${li(s.items, 'ol')}`; break;
    case 'formula': body = `<h3>${esc(s.titulo)}</h3><div class="pr"><b>Prompt:</b> ${esc(s.prompt)}</div><div class="fxbox">${esc(s.formula)}</div>${s.nota ? `<p>${esc(s.nota)}</p>` : ''}`; break;
    case 'reto': body = `<span class="tag">Opcional · 5 min</span><h3>${esc(s.titulo)}</h3><p>${esc(s.texto)}</p>`; break;
    case 'tarjetas': body = `<h3>${esc(s.titulo)}</h3><div class="tc">${(s.items || []).map(x => `<div><b>${esc(x.h)}</b><p>${esc(x.p)}</p><i>${esc(x.precio)}</i></div>`).join('')}</div>`; break;
    default: body = `<h3>${esc(s.titulo)}</h3><p>${esc(s.texto)}</p>`;
  }
  return `<div class="slide ${esc(s.t)}"><div class="in">${body}</div></div>`;
}
function deckHTML(slides, id) {
  return `<div class="deck" id="${id}" tabindex="0" aria-label="Diapositivas">${slides.map(slideHTML).join('')}</div>
  <div class="deckbar"><span id="${id}-n">1 / ${slides.length}</span>
  <button class="ghost" data-dk="${id}" data-dir="-1" aria-label="Anterior">← Anterior</button>
  <button class="ghost" data-dk="${id}" data-dir="1" aria-label="Siguiente">Siguiente →</button>
  <button class="ghost" data-fs="${id}">Pantalla completa</button>${window.self === window.top ? `<button class="ghost" data-print>Guardar PDF</button>` : ''}</div>`;
}
function wireDecks() {
  document.querySelectorAll('.deck').forEach(dk => {
    const n = document.getElementById(dk.id + '-n'), tot = dk.children.length;
    const cur = () => Math.round(dk.scrollLeft / Math.max(1, dk.clientWidth + 16));
    dk.addEventListener('scroll', () => { if (n) n.textContent = (cur() + 1) + ' / ' + tot; }, { passive: true });
    dk.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); go(dk, e.key === 'ArrowRight' ? 1 : -1); } });
  });
}
function go(dk, dir) { const i = Math.round(dk.scrollLeft / Math.max(1, dk.clientWidth + 16)); const t = dk.children[Math.min(dk.children.length - 1, Math.max(0, i + dir))]; if (t) dk.scrollTo({ left: t.offsetLeft - dk.offsetLeft, behavior: 'smooth' }); }
document.addEventListener('click', e => {
  const b = e.target.closest('[data-dk]'); if (b) { go(document.getElementById(b.dataset.dk), +b.dataset.dir); return; }
  const f = e.target.closest('[data-fs]'); if (f) { const el = document.getElementById(f.dataset.fs); try { (el.requestFullscreen || el.webkitRequestFullscreen).call(el); } catch (er) { toast('Tu navegador no permite pantalla completa aquí.'); } return; }
  if (e.target.closest('[data-print]')) { try { window.print(); } catch (er) {} }
});

/* ---------- Vistas públicas ---------- */
const etiquetaFecha = c => {
  if (!c.abre) return '';
  const d = new Date(c.abre[0], c.abre[1] - 1, c.abre[2]);
  return `<p class="pill ac">${new Date() < d ? 'Abre el ' + d.toLocaleDateString('es-MX', { day: 'numeric', month: 'long' }) : 'Ya disponible'}</p>`;
};
const notaPrecio = c => c.precioNormal && window.LANZAMIENTO && LANZAMIENTO.activo ? `<p class="small mute">${esc(LANZAMIENTO.texto)}. Después, ${esc(c.precioNormal)}.</p>` : '';
function vInicio() {
  const cards = CURSOS.map(c => `<article class="card${c.proximamente ? ' ancha' : ''}">${etiquetaFecha(c)}<h3>${esc(c.nombre)}</h3><p class="mute">${esc(c.gancho)}</p><div class="price">${esc(c.precio)}</div>${notaPrecio(c)}
    <ul class="tick">${c.incluye.map(x => `<li>${esc(x)}</li>`).join('')}</ul><a class="btn" style="margin-top:auto" href="#curso-${esc(c.id)}">${c.servicio ? 'Ver asesoría' : 'Ver curso'}</a></article>`).join('');
  return `<section class="hero band"><div class="wrap">
    <div><h1>Excel con IA para gente que trabaja</h1>
      <p class="lead">Cursos grabados y cortos de Excel con inteligencia artificial. Clases que ves en el celular, retos opcionales de 5 minutos y Copilot dentro de Excel, o la app gratis al lado.</p>
      <div style="display:flex;gap:12px;flex-wrap:wrap"><a class="btn ac" href="#curso-clase-muestra">Empieza con la clase muestra</a><a class="btn ghost" style="color:#fff;box-shadow:inset 0 0 0 1.5px #ffffff66" href="#cursos">Ver cursos</a></div></div>
    <div class="sheet" aria-label="Ejemplo: la IA llena una hoja de Excel">
      <div class="bar"><b style="color:#107c41">fx</b><div class="fx">=BUSCARX(B2,Catalogo!A:A,Catalogo!D:D)</div></div>
      <div class="grid">
        <div class="h"></div><div class="h">A</div><div class="h">B</div><div class="h">C</div><div class="h">D</div>
        <div class="h">1</div><div><b>Cliente</b></div><div><b>Código</b></div><div><b>Cant.</b></div><div><b>Precio</b></div>
        <div class="h">2</div><div>Notaría 23</div><div>T-203</div><div>2</div><div class="on ai">$3,150.00</div>
        <div class="h">3</div><div>Estética Glamour</div><div>P-101</div><div>5</div><div class="ai">$780.00</div>
        <div class="h">4</div><div>Colegio Luna</div><div>L-302</div><div>12</div><div class="ai">$130.00</div>
        <div class="h">5</div><div>Taller Reyes</div><div>M-401</div><div>1</div><div class="ai">$4,200.00</div>
      </div>
      <div class="ask"><b>Prompt</b><span>“El código está en la columna B y el catálogo en otra hoja. Dame la fórmula para traer el precio.”</span></div>
    </div></div></section>
  <section class="band" id="cursos"><div class="wrap"><h2>Cursos</h2><p class="mute" style="margin-top:8px">Empieza con la clase muestra. Si ya compraste Principiante, tienes $200 de descuento en el Intermedio o en una asesoría.</p><div class="cards">${cards}</div></div></section>
  <section class="band green"><div class="wrap split">
    <div><h2>¿Por qué tomar mis clases?</h2><ul class="tick" style="margin-top:20px">
      ${(window.POR_QUE || []).map(x => `<li><b>${esc(x.h)}</b> ${esc(x.p)}</li>`).join('')}</ul></div>
    <div><h2>Cómo inscribirte</h2><ol class="steps"><li>Escríbeme por WhatsApp</li><li>Te mando el link de pago de Mercado Pago o los datos para transferencia</li><li>Activo tu curso con tu correo</li><li>Desde el día que abre tu curso, entras aquí con tu correo y avanzas a tu ritmo</li></ol></div>
  </div></section>
  ${window.CONSTANCIA ? `<section class="band"><div class="wrap split" style="align-items:center">
    <div><h2>${esc(CONSTANCIA.titulo)}</h2><p style="margin-top:14px">${esc(CONSTANCIA.texto)}</p>
      <ul class="tick" style="margin-top:20px">${CONSTANCIA.puntos.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      <p class="mute small" style="margin-top:16px">${esc(CONSTANCIA.nota)}</p></div>
    <div class="const" role="img" aria-label="Ejemplo de la constancia"><span class="kb">KB</span><p>Constancia de</p><b class="f">Excel + IA Intermedio</b><p>para</p><span class="nom">Tu nombre aquí</span>
      <p>8 clases · unas 3 horas · proyecto final entregado</p><div class="pie"><span>${esc(P.nombre || '')}</span><span>Fecha y folio</span></div><small>Ejemplo</small></div>
  </div></section>` : ''}
  <section class="band${window.CONSTANCIA ? ' green' : ''}"><div class="wrap split">
    <div><h2>Quién soy</h2><p style="margin-top:14px">Soy ${esc(P.nombre || 'Karla Vargas Bautista')}, ingeniera en sistemas computacionales y técnica en informática, y estoy empezando en el mundo de los datos. Desde 2024 doy cursos de Excel en línea a estudiantes y profesionistas. Ahora sumo la inteligencia artificial para que hagas en minutos lo que antes te tomaba horas.</p>
      <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:20px">${contacto('Hola Karla, quiero información de los cursos')}<a class="btn ghost" href="#presentacion">Ver presentación</a></div></div>
    <div class="card"><h3>¿Ya eres alumna o alumno?</h3><p class="mute">Entra con el correo con el que te inscribiste para ver tus clases, archivos y dudas.</p><a class="btn" href="#entrar">Entrar a mis cursos</a></div>
  </div></section>`;
}
function vCurso(c) {
  const ls = lecciones(c);
  const acc = state.access.has(c.id);
  return `<section class="band green"><div class="wrap split">
    <div><p class="pill">${c.servicio ? 'Asesoría' : c.proximamente ? 'Próximamente' : 'Curso'}</p>${etiquetaFecha(c).replace('<p class="', '<p style="margin-top:8px" class="')}<h1 style="margin-top:12px">${esc(c.nombre)}</h1><p style="margin:14px 0 20px;font-size:18px">${esc(c.gancho)}</p>
      <div class="price">${esc(c.precio)}</div>${notaPrecio(c)}<div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:18px">
      ${acc && !c.servicio ? `<a class="btn" href="#c-${esc(c.id)}-1">Ir a mi curso</a>` : c.proximamente ? contacto('Hola Karla, avísame cuando salga ' + c.nombre) : c.servicio ? contacto('Hola Karla, quiero una asesoría personalizada') : contacto('Hola Karla, quiero inscribirme a ' + c.nombre)}</div></div>
    <div class="card"><h3>Incluye</h3><ul class="tick">${c.incluye.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div></div></section>
  ${ls.length ? `<section class="band"><div class="wrap"><h2>Temario</h2><div class="list" style="margin-top:20px">
    ${ls.map(l => `<div class="row"><b>Clase ${l.n}</b><span class="grow">${esc(l.titulo)}</span><span class="mute small">${esc(l.sub)}</span></div>`).join('')}</div></div></section>` : ''}`;
}
function vPresentacion() {
  const d = deck(state.deck) || DECKS[0];
  return `<section class="band"><div class="wrap"><h2>${esc(d.nombre)}</h2><p class="mute" style="margin:8px 0 16px">${esc(d.para)}. Usa las flechas del teclado o desliza.</p>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px">${DECKS.map(x => `<button class="${x.id === d.id ? '' : 'ghost'}" data-deck="${esc(x.id)}">${esc(x.nombre)}</button>`).join('')}</div>
    ${deckHTML(d.slides, 'dk-main')}</div></section>`;
}

/* ---------- Acceso ---------- */
function vEntrar() {
  if (SIN_ALUMNOS) return `<section class="band"><div class="box"><h2>Zona de alumnos</h2><p>Estoy preparando el acceso. Si ya te inscribiste o quieres inscribirte, escríbeme.</p>${contacto('Hola Karla, quiero entrar a mis cursos')}</div></section>`;
  if (state.user) return `<section class="band"><div class="box"><h2>Ya entraste</h2><p>Hola, ${esc(state.user.nombre)}.</p><a class="btn" href="#mis-cursos">Ir a mis cursos</a><button class="ghost" id="salir">Salir</button></div></section>`;
  return `<section class="band"><form class="box" id="login"><h2>Entrar a mis cursos</h2>
    <p class="mute">${API.demo ? 'Prueba la página como alumna o como administradora.' : 'Escribe tu correo y te mandamos un enlace para entrar. No necesitas contraseña.'}</p>
    <div><label for="em">Correo</label><input id="em" type="email" required autocomplete="email" placeholder="tucorreo@gmail.com"></div>
    <button type="submit">${API.demo ? 'Entrar con este correo' : 'Mandarme el enlace'}</button>
    ${API.demo ? `<div style="display:grid;gap:10px"><button type="button" class="ghost" data-demo="ana">Entrar como alumna (Ana, curso Intermedio)</button><button type="button" class="ghost" data-demo="admin">Entrar como administradora</button></div>` : ''}
  </form></section>`;
}
function vMisCursos() {
  if (!state.user) return needLogin();
  const cards = CURSOS.filter(c => !c.servicio && !c.proximamente).map(c => { const ok = state.access.has(c.id); const ls = lecciones(c); const done = ls.filter(l => state.prog.has(c.id + ':' + l.n)).length;
    return `<article class="card ${ok ? '' : 'lock'}"><p class="pill ${ok ? '' : 'ac'}">${ok ? 'Activo' : 'Sin acceso'}</p><h3>${esc(c.nombre)}</h3>
    ${ok ? `<div class="prog" aria-label="Avance"><i style="width:${ls.length ? Math.round(done / ls.length * 100) : 0}%"></i></div><p class="small mute">${done} de ${ls.length} clases vistas</p><a class="btn" href="#c-${esc(c.id)}-1">Entrar</a>`
      : `<p class="mute">${esc(c.gancho)}</p><a class="btn ghost" href="#curso-${esc(c.id)}">Ver cómo inscribirme</a>`}</article>`; }).join('');
  return `<section class="band"><div class="wrap"><h2>Hola, ${esc(state.user.nombre)}</h2><p class="mute" style="margin-top:8px">Tus cursos se activan cuando confirmo tu pago. Si pagaste y no ves tu curso, escríbeme.</p>
    <div class="cards">${cards}</div>${state.user.admin ? `<p style="margin-top:24px"><a class="btn ac" href="#admin">Ir al panel de administración</a></p>` : ''}</div></section>`;
}
const needLogin = () => `<section class="band"><div class="box"><h2>Entra primero</h2><p class="mute">Esta parte es para alumnos.</p><a class="btn" href="#entrar">Entrar</a></div></section>`;

async function vLeccion(c, n) {
  if (!state.user) return needLogin();
  if (!state.access.has(c.id)) return `<section class="band"><div class="box"><h2>Este curso no está activo en tu cuenta</h2><p class="mute">Se activa cuando confirmo tu pago.</p><a class="btn" href="#curso-${esc(c.id)}">Ver cómo inscribirme</a></div></section>`;
  const ls = lecciones(c), l = ls.find(x => x.n === n) || ls[0];
  const [url, dudas] = await Promise.all([API.video(c.id, l.n), API.dudas(c.id, l.n)]);
  const files = (c.archivos && c.archivos[l.n]) || [];
  const reto = l.slides.find(s => s.t === 'reto');
  const visto = state.prog.has(c.id + ':' + l.n);
  const done = ls.filter(x => state.prog.has(c.id + ':' + x.n)).length;
  const yt = (url.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/) || [])[1];
  const vid = yt ? `<iframe src="https://www.youtube-nocookie.com/embed/${yt}?rel=0" title="${esc(l.titulo)}" allow="fullscreen; picture-in-picture" allowfullscreen></iframe>`
    : url ? `<p>Este video está en <a href="${esc(url)}" style="color:#fff">este enlace</a>.</p>`
    : `<div><p class="f" style="font-size:22px;font-weight:700">Aquí va el video de la clase</p><p class="small">${state.user.admin ? 'Agrégalo desde el panel de administración, en Videos.' : 'Pronto estará disponible.'}</p></div>`;
  const tab = state.tab || 'diapositivas';
  const panel = {
    diapositivas: l.slides.length ? deckHTML(l.slides, 'dk-l') : '<p class="mute">Esta sesión no tiene diapositivas.</p>',
    archivos: files.length ? `<div class="list">${files.map(f => `<div class="row"><span class="grow">${esc(f)}</span><button class="ghost" data-file="${esc(f)}">Descargar</button></div>`).join('')}</div>` : '<p class="mute">Esta clase no tiene archivos.</p>',
    reto: reto ? `<div class="q"><span class="pill ac">Opcional · 5 minutos</span><p style="font-size:18px">${esc(reto.texto)}</p><p class="mute small">Si no tienes tiempo hoy, no pasa nada: la clase ya te sirvió.</p></div>` : '<p class="mute">Esta clase no tiene reto.</p>',
    dudas: `<div class="list">${dudas.map(d => `<div class="q"><p><b>${esc(d.nombre || 'Alumno')}</b> <span class="mute small">${fecha(d.creado)}</span></p><p>${esc(d.pregunta)}</p>${d.respuesta ? `<div class="a"><b>Karla:</b> ${esc(d.respuesta)}</div>` : '<span class="pill ac">Pendiente de respuesta</span>'}</div>`).join('') || '<p class="mute">Todavía no hay dudas en esta clase.</p>'}</div>
      <form id="duda" style="display:grid;gap:10px;margin-top:16px"><label for="dq">Tu duda</label><textarea id="dq" rows="3" required maxlength="1500" placeholder="Escribe tu pregunta sobre esta clase"></textarea><button type="submit">Enviar duda</button></form>`
  };
  return `<section class="band"><div class="wrap app">
    <aside class="side"><a href="#mis-cursos" class="small">← Mis cursos</a><h3 style="margin:10px 0 0">${esc(c.nombre)}</h3>
      <div class="prog"><i style="width:${Math.round(done / ls.length * 100)}%"></i></div>
      ${ls.map(x => `<a href="#c-${esc(c.id)}-${x.n}" class="${x.n === l.n ? 'on' : ''}"><span class="mute small">${x.n}</span><span>${esc(x.titulo)}</span>${state.prog.has(c.id + ':' + x.n) ? '<span class="ok" aria-label="vista">✓</span>' : ''}</a>`).join('')}</aside>
    <div><p class="mute small">Clase ${l.n} · ${esc(l.sub)}</p><h2 style="margin:6px 0 16px">${esc(l.titulo)}</h2>
      <div class="video">${vid}</div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px"><button id="visto" class="${visto ? 'ghost' : ''}">${visto ? '✓ Vista' : 'Marcar como vista'}</button>
        ${ls.find(x => x.n === l.n + 1) ? `<a class="btn ghost" href="#c-${esc(c.id)}-${l.n + 1}">Siguiente clase →</a>` : ''}</div>
      <div class="tabs" role="tablist">${['diapositivas', 'archivos', 'reto', 'dudas'].map(t => `<button role="tab" aria-selected="${t === tab}" class="${t === tab ? 'on' : ''}" data-tab="${t}">${t[0].toUpperCase() + t.slice(1)}${t === 'dudas' && dudas.length ? ` (${dudas.length})` : ''}</button>`).join('')}</div>
      <div>${panel[tab]}</div></div></div></section>`;
}

/* ---------- Administración ---------- */
async function vAdmin() {
  if (!state.user) return needLogin();
  if (!state.user.admin) return `<section class="band"><div class="box"><h2>Solo para la administradora</h2><a class="btn" href="#mis-cursos">Ir a mis cursos</a></div></section>`;
  const t = state.atab || 'alumnos';
  let body = '';
  if (t === 'alumnos') {
    const al = await API.alumnos();
    body = `<form id="grant" class="row" style="margin-bottom:16px"><div class="grow" style="min-width:220px"><label for="ge">Correo del alumno (después de confirmar su pago)</label><input id="ge" type="email" required placeholder="correo@gmail.com"></div>
      <div style="min-width:200px"><label for="gc">Curso</label><select id="gc">${CURSOS.filter(c => !c.gratis && !c.proximamente).map(c => `<option value="${esc(c.id)}">${esc(c.nombre)}</option>`).join('')}</select></div><button type="submit" style="align-self:flex-end">Activar curso</button></form>
      <div class="scroll"><table class="stack"><thead><tr><th>Alumno</th><th>Cursos activos</th><th>Registro</th><th>Última entrada</th></tr></thead><tbody>
      ${al.map(a => `<tr><td><b>${esc(a.nombre || '—')}</b><br><span class="mute small">${esc(a.email)}</span></td><td>${a.cursos.map(cid => `<span class="pill">${esc((curso(cid) || {}).nombre || cid)} <button class="ghost" style="min-height:24px;padding:0 6px" data-rev="${esc(a.email)}|${esc(cid)}" aria-label="Quitar acceso">×</button></span>`).join(' ') || '<span class="mute small">Sin cursos</span>'}</td><td>${a.creado ? fecha(a.creado) : '—'}</td><td>${a.ultimo ? fecha(a.ultimo) : '—'}</td></tr>`).join('')}</tbody></table></div>`;
  } else if (t === 'dudas') {
    const ds = await API.todasDudas(); const pend = ds.filter(d => !d.respuesta);
    body = `<p class="mute" style="margin-bottom:12px">${pend.length} sin responder</p><div class="list">${[...pend, ...ds.filter(d => d.respuesta)].map(d => `<div class="q"><p><b>${esc(d.nombre || d.email)}</b> · <span class="small">${esc((curso(d.curso_id) || {}).nombre || d.curso_id)}, clase ${esc(d.leccion)}</span> <span class="mute small">${fecha(d.creado)}</span></p><p>${esc(d.pregunta)}</p>
      ${d.respuesta ? `<div class="a"><b>Tu respuesta:</b> ${esc(d.respuesta)}</div>` : `<form data-ans="${esc(d.id)}" style="display:grid;gap:8px"><textarea rows="2" required placeholder="Escribe tu respuesta"></textarea><button type="submit">Responder</button></form>`}</div>`).join('') || '<p class="mute">No hay dudas todavía.</p>'}</div>`;
  } else if (t === 'estadisticas') {
    const [vs, al, pr] = await Promise.all([API.visitas(), API.alumnos(), API.todosProgresos()]);
    const desde = Date.now() - 30 * 864e5, v30 = vs.filter(v => v.creado >= desde);
    const porDia = {}; for (let i = 13; i >= 0; i--) porDia[hoyKey(Date.now() - i * 864e5)] = 0;
    v30.forEach(v => { const k = hoyKey(v.creado); if (k in porDia) porDia[k]++; });
    const maxD = Math.max(1, ...Object.values(porDia));
    const rutas = {}; v30.forEach(v => { rutas[v.ruta] = (rutas[v.ruta] || 0) + 1; });
    const top = Object.entries(rutas).sort((a, b) => b[1] - a[1]).slice(0, 8), maxR = Math.max(1, ...top.map(x => x[1]));
    const nombreRuta = r => { const m = r.match(/^c-(.+)-(\d+)$/); if (m) { const c = curso(m[1]); const l = c && lecciones(c).find(x => x.n === +m[2]); return (c ? c.nombre : m[1]) + ' · ' + (l ? l.titulo : 'Clase ' + m[2]); } return { inicio: 'Inicio', 'mis-cursos': 'Mis cursos', presentacion: 'Presentación', entrar: 'Entrar' }[r] || (r.startsWith('curso-') ? 'Página de ' + ((curso(r.slice(6)) || {}).nombre || r) : r); };
    const activos = new Set(v30.filter(v => v.email && v.creado >= Date.now() - 7 * 864e5).map(v => v.email)).size;
    const pagos = al.filter(a => a.cursos.length).length;
    body = `<div class="kpis"><div class="kpi"><b>${v30.length.toLocaleString('es-MX')}</b>visitas en 30 días</div><div class="kpi"><b>${al.length}</b>alumnos registrados</div><div class="kpi"><b>${pagos}</b>con curso de pago</div><div class="kpi"><b>${activos}</b>alumnos activos esta semana</div><div class="kpi"><b>${pr.length}</b>clases marcadas como vistas</div></div>
      <div class="split"><div><h3 style="margin-bottom:12px">Visitas por día (14 días)</h3><div class="bars">${Object.entries(porDia).map(([k, n]) => `<div><span class="small">${fecha(k + 'T12:00')}</span><i style="width:${Math.max(2, n / maxD * 100)}%"></i><span>${n}</span></div>`).join('')}</div></div>
      <div><h3 style="margin-bottom:12px">Páginas más vistas</h3><div class="bars">${top.map(([r, n]) => `<div style="grid-template-columns:minmax(0,1.2fr) minmax(0,1fr) 44px"><span class="small">${esc(nombreRuta(r))}</span><i style="width:${n / maxR * 100}%"></i><span>${n}</span></div>`).join('')}</div></div></div>`;
  } else {
    const opts = CURSOS.flatMap(c => lecciones(c).map(l => ({ v: c.id + '|' + l.n, t: c.nombre + ' · ' + l.n + '. ' + l.titulo })));
    body = `<p class="mute" style="margin-bottom:14px">Sube cada video a YouTube como <b>No listado</b> y pega aquí el enlace. Solo lo verán los alumnos con acceso al curso.</p>
      <form id="vid" style="display:grid;gap:12px;max-width:640px"><div><label for="vc">Clase</label><select id="vc">${opts.map(o => `<option value="${esc(o.v)}">${esc(o.t)}</option>`).join('')}</select></div>
      <div><label for="vu">Enlace del video</label><input id="vu" type="url" required placeholder="https://youtu.be/..."></div><button type="submit">Guardar video</button></form>`;
  }
  return `<section class="band"><div class="wrap"><h2>Panel de administración</h2>
    <div class="tabs">${[['alumnos', 'Alumnos y pagos'], ['dudas', 'Dudas'], ['estadisticas', 'Estadísticas'], ['videos', 'Videos']].map(([k, v]) => `<button class="${k === t ? 'on' : ''}" data-atab="${k}">${v}</button>`).join('')}</div>${body}</div></section>`;
}

/* ---------- Enrutador ---------- */
const state = { user: null, access: new Set(), prog: new Set(), tab: 'diapositivas', atab: 'alumnos', deck: 'portafolio' };
async function refresh() { state.user = await API.session(); state.access = await API.access(); state.prog = await API.progress(); }
function navHTML() {
  return `<a href="#inicio">Inicio</a><a href="#cursos">Cursos</a><a href="#presentacion">Presentación</a>` +
    (state.user ? `<a href="#mis-cursos">Mis cursos</a>${state.user.admin ? '<a href="#admin">Panel</a>' : ''}<a href="#entrar">Mi cuenta</a>` : `<a href="#entrar" style="background:var(--mb);color:#fff">Entrar</a>`);
}
let lastRoute = '';
async function render() {
  const r = (location.hash || '#inicio').slice(1) || 'inicio';
  if (r !== lastRoute) { if (!/^c-/.test(r) || !/^c-/.test(lastRoute)) state.tab = 'diapositivas'; try { API.track(r); } catch (e) {} }
  const changed = r !== lastRoute; lastRoute = r;
  document.getElementById('nav').innerHTML = navHTML();
  let html;
  try {
    if (r === 'inicio' || r === 'cursos') html = vInicio();
    else if (r.startsWith('curso-') && curso(r.slice(6))) html = vCurso(curso(r.slice(6)));
    else if (r === 'presentacion') html = vPresentacion();
    else if (r === 'entrar') html = vEntrar();
    else if (r === 'mis-cursos') html = vMisCursos();
    else if (r === 'admin') html = await vAdmin();
    else { const m = r.match(/^c-(.+)-(\d+)$/); html = m && curso(m[1]) ? await vLeccion(curso(m[1]), +m[2]) : vInicio(); }
  } catch (e) { html = `<section class="band"><div class="box"><h2>Algo falló</h2><p class="mute">${esc(e.message || e)}</p></div></section>`; }
  app.innerHTML = html; wireDecks();
  if (changed) { if (r === 'cursos') { const el = document.getElementById('cursos'); if (el) el.scrollIntoView(); } else window.scrollTo(0, 0); }
}
window.addEventListener('hashchange', render);

/* Acciones */
document.addEventListener('click', async e => {
  const t = e.target;
  if (t.closest('[data-deck]')) { state.deck = t.closest('[data-deck]').dataset.deck; render(); }
  else if (t.closest('[data-tab]')) { state.tab = t.closest('[data-tab]').dataset.tab; render(); }
  else if (t.closest('[data-atab]')) { state.atab = t.closest('[data-atab]').dataset.atab; render(); }
  else if (t.closest('[data-demo]')) { await API.loginDemo(t.closest('[data-demo]').dataset.demo); await refresh(); location.hash = 'mis-cursos'; render(); }
  else if (t.id === 'salir') { await API.logout(); await refresh(); location.hash = 'inicio'; render(); }
  else if (t.id === 'visto') { const m = lastRoute.match(/^c-(.+)-(\d+)$/); const k = m[1] + ':' + m[2]; await API.mark(m[1], +m[2], !state.prog.has(k)); state.prog = await API.progress(); render(); }
  else if (t.closest('[data-file]')) {
    const m = lastRoute.match(/^c-(.+)-(\d+)$/); const name = t.closest('[data-file]').dataset.file;
    const url = await API.fileUrl(m[1], name);
    if (url) { const a = document.createElement('a'); a.href = url; a.rel = 'noopener'; document.body.appendChild(a); a.click(); a.remove(); }
    else toast(API.demo ? 'En modo demostración no hay descargas. Con Supabase el archivo se descarga aquí.' : 'No se encontró el archivo. Revisa que esté subido en Supabase.');
  }
  else if (t.closest('[data-rev]')) { const [em, cid] = t.closest('[data-rev]').dataset.rev.split('|'); await API.revoke(em, cid); toast('Acceso quitado'); render(); }
});
document.addEventListener('submit', async e => {
  e.preventDefault(); const f = e.target;
  try {
    if (f.id === 'login') { const em = f.querySelector('#em').value.trim(); const r = await API.loginEmail(em); if (r.directo) { await refresh(); location.hash = 'mis-cursos'; render(); } else { f.innerHTML = `<h2>Revisa tu correo</h2><p>Te mandamos un enlace a <b>${esc(em)}</b>. Ábrelo desde este mismo dispositivo para entrar.</p>`; } }
    else if (f.id === 'duda') { const m = lastRoute.match(/^c-(.+)-(\d+)$/); await API.ask(m[1], +m[2], f.querySelector('#dq').value.trim()); toast('Duda enviada. Te respondo aquí mismo.'); render(); }
    else if (f.id === 'grant') { const em = f.querySelector('#ge').value.trim().toLowerCase(); await API.grant(em, f.querySelector('#gc').value); toast('Curso activado para ' + em); render(); }
    else if (f.dataset.ans) { await API.answer(isNaN(+f.dataset.ans) ? f.dataset.ans : +f.dataset.ans, f.querySelector('textarea').value.trim()); toast('Respuesta publicada'); render(); }
    else if (f.id === 'vid') { const [c, n] = f.querySelector('#vc').value.split('|'); await API.setVideo(c, +n, f.querySelector('#vu').value.trim()); toast('Video guardado'); f.reset(); }
  } catch (er) { toast('No se pudo guardar: ' + (er.message || er)); }
});

document.getElementById('yr').textContent = new Date().getFullYear();
document.getElementById('social').innerHTML = [P.instagram && `<a href="${esc(P.instagram)}">Instagram</a>`, P.facebook && `<a href="${esc(P.facebook)}">Facebook</a>`].filter(Boolean).join(' · ');
// El enlace del correo regresa con los datos de la sesión (o un error) después del #.
const VUELTA = window.HASH_INICIAL || '';
refresh().catch(() => {}).then(() => {
  if (/access_token=/.test(VUELTA)) history.replaceState(null, '', location.pathname + (state.user ? '#mis-cursos' : '#entrar'));
  else if (/(^#|&)error(_code)?=/.test(VUELTA)) { history.replaceState(null, '', location.pathname + '#entrar'); toast('El enlace ya venció o ya se usó. Pide uno nuevo.'); }
  render();
});
}
