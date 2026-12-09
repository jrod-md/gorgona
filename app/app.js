/**
 * Gorgona · concept web (Álbum Panamá).
 * Lee las series y paradas de contenido/ (modelo en docs/CONTENIDO.md).
 * Rutas:  #/                 pasaporte
 *         #/mapa             mapa en esquema
 *         #/lugar/<id>        página de lugar
 */

const CONTENIDO = new URL('../contenido/', import.meta.url);
const RAIZ = new URL('../', import.meta.url);
const CLAVE = 'gorgona_app_v1';
const ISSUE_URL = 'https://github.com/jrod-md/gorgona/issues/new?template=sugerir-lugar.yml';

const TEXTOS = {
  es: {
    titulo: 'Colecciona Panamá',
    serie: 'Serie',
    parada: (i, n) => `parada ${i} de ${n}`,
    nParadas: (n) => `${n} paradas`,
    aquiVaLaTuya: 'aquí va la tuya',
    conseguida: 'Conseguida',
    porConseguir: 'Por conseguir',
    comoSellar: (r) => `Se sella por GPS a menos de ${r} m del punto del lugar, o con su código QR.`,
    yaLlegue: 'Ya llegué',
    escanearQr: 'Escanear QR',
    notaDemo: 'Demo: este botón no comprueba tu ubicación. Concepto: el QR de respaldo iría en un letrero en el sitio; hoy ese letrero no existe.',
    conseguidaEl: (f) => `La sellaste el ${f}.`,
    conFuentes: (f) => `Con fuentes · revisado ${f}`,
    porVerificar: 'Por verificar',
    confirmado: (f) => `Confirmado ${f}`,
    fuentesN: (n) => (n === 1 ? 'Fuente 1' : `Fuentes 1 a ${n}`),
    faltanFuentes: 'Faltan fuentes',
    antesDeIr: 'Antes de ir',
    loQueSabemos: 'Lo que sabemos y lo que no.',
    designacion: 'Designación oficial',
    ninguna: 'No tiene una designación registrada en nuestros datos.',
    donde: 'Dónde',
    coordenadas: (c) => `Coordenadas ${c}. Radio para sellar: `,
    sinCoordenadas: 'Coordenadas pendientes.',
    estadoVisita: 'Estado de visita',
    transporte: 'En transporte público',
    sinTransporte: 'Según las fuentes, no hay Metro ni MetroBus cerca.',
    transporteSinInvestigar: 'Todavía no investigamos cómo llegar en transporte público.',
    conFuente: (f) => `Con fuente · ${f}`,
    subir: 'subir en',
    bajar: 'bajar en',
    fuente: 'Fuente',
    verificacion: 'Última verificación',
    sinVerificar: 'Nadie ha verificado este lugar todavía.',
    notas: 'Notas de curaduría',
    anterior: 'Anterior',
    siguiente: 'Siguiente',
    vecinas: 'Paradas vecinas',
    fuentes: 'Fuentes',
    consultada: (f) => `consultada el ${f}`,
    sinFuentes: 'Este lugar de ejemplo todavía no tiene fuentes.',
    notaFuentes: 'Cada dato dice cuándo se revisó por última vez. Si ves algo desactualizado, avísanos y lo marcamos.',
    curaduria: 'Rutas de ejemplo para esta demostración. La curaduría final corresponde a la autoridad o al municipio.',
    sugerir: 'Sugerir un lugar',
    notaArte: 'Ilustración provisional generada con IA. El arte final será comisionado a artistas panameños.',
    estados: {
      abierto: 'Abierto',
      'en restauración': 'En restauración',
      cerrado: 'Cerrado',
      desconocido: 'Sin confirmar'
    },
    avisos: {
      desconocido: 'No hemos confirmado si este lugar está abierto al público. Consulta con el sitio antes de ir.',
      'en restauración': 'Este lugar está en restauración y el acceso puede estar limitado.',
      cerrado: 'Este lugar está cerrado al público.'
    },
    avisoTitulo: (e) => `Estado de visita: ${e.toLowerCase()}`,
    altEstampilla: (n) => `Estampilla de ${n}`,
    altVacia: (n) => `Espacio vacío para la estampilla de ${n}`,
    noEncontrado: 'No encontramos ese lugar.',
    errorCarga: 'No se pudo cargar el contenido.',
    pasaporte: 'Pasaporte',
    heroe1: 'Tu Panamá,',
    heroe2: 'sello a sello.',
    notaConteo: (c, n) => (c === 0 ? 'el primero te espera' : `¡${c} de ${n}! vas bien`),
    lineaSerie: (c, n) =>
      c === 0 ? 'Todavía en blanco. El primero es el que más se recuerda.' : c === n ? '¡Cerrada! Todas tuyas.' : `Te faltan ${n - c} para cerrarla.`,
    sellada: (n) => `${n}, sellada`,
    nav: { mapa: 'Mapa', pasaporte: 'Pasaporte', sellar: 'Sellar', recuerdos: 'Recuerdos', perfil: 'Perfil' },
    pronto: 'Próximamente',
    tuMapa: 'Tu mapa',
    esquema: 'Esquema · no a escala',
    filtro: 'Filtrar series',
    todas: 'Todas',
    estuviste: '¡aquí estuviste!',
    siguienteMapa: 'siguiente',
    sellado: 'sellado',
    proximo: 'Tu próximo sello',
    mapaAria: (n) => `Esquema de la serie ${n} y sus lugares, en el orden de la serie`,
    ordenNota: 'Los lugares van en el orden de la serie, no en su posición real.'
  },
  en: {
    titulo: 'Collect Panama',
    serie: 'Series',
    parada: (i, n) => `stop ${i} of ${n}`,
    nParadas: (n) => `${n} stops`,
    aquiVaLaTuya: 'yours goes here',
    conseguida: 'Collected',
    porConseguir: 'Still to get',
    comoSellar: (r) => `Stamped by GPS within ${r} m of the site's point, or with its QR code.`,
    yaLlegue: "I'm here",
    escanearQr: 'Scan QR',
    notaDemo: 'Demo: this button does not check your location. Concept: the backup QR would go on a sign at the site; that sign does not exist today.',
    conseguidaEl: (f) => `You stamped it on ${f}.`,
    conFuentes: (f) => `Sourced · checked ${f}`,
    porVerificar: 'Not verified yet',
    confirmado: (f) => `Confirmed ${f}`,
    fuentesN: (n) => (n === 1 ? 'Source 1' : `Sources 1 to ${n}`),
    faltanFuentes: 'Sources missing',
    antesDeIr: 'Before you go',
    loQueSabemos: 'What we know and what we don’t.',
    designacion: 'Official designation',
    ninguna: 'No designation on record in our data.',
    donde: 'Where',
    coordenadas: (c) => `Coordinates ${c}. Stamping radius: `,
    sinCoordenadas: 'Coordinates pending.',
    estadoVisita: 'Visiting status',
    transporte: 'By public transport',
    sinTransporte: 'According to our sources, there is no Metro or MetroBus nearby.',
    transporteSinInvestigar: 'We have not looked into public transport here yet.',
    conFuente: (f) => `Sourced · ${f}`,
    subir: 'board at',
    bajar: 'get off at',
    fuente: 'Source',
    verificacion: 'Last checked',
    sinVerificar: 'Nobody has checked this place yet.',
    notas: 'Curation notes',
    anterior: 'Previous',
    siguiente: 'Next',
    vecinas: 'Neighbouring stops',
    fuentes: 'Sources',
    consultada: (f) => `accessed ${f}`,
    sinFuentes: 'This sample place has no sources yet.',
    notaFuentes: 'Every fact says when it was last checked. If something is out of date, tell us and we will flag it.',
    curaduria: 'Sample routes for this demo. Final curation belongs to the relevant authority or municipality.',
    sugerir: 'Suggest a place',
    notaArte: 'Provisional AI-generated illustration. Final art will be commissioned from Panamanian artists.',
    estados: {
      abierto: 'Open',
      'en restauración': 'Under restoration',
      cerrado: 'Closed',
      desconocido: 'Not confirmed'
    },
    avisos: {
      desconocido: 'We have not confirmed whether this place is open to the public. Check with the site before you go.',
      'en restauración': 'This place is under restoration and access may be limited.',
      cerrado: 'This place is closed to the public.'
    },
    avisoTitulo: (e) => `Visiting status: ${e.toLowerCase()}`,
    altEstampilla: (n) => `${n} stamp`,
    altVacia: (n) => `Empty space for the ${n} stamp`,
    noEncontrado: 'We could not find that place.',
    errorCarga: 'The content could not be loaded.',
    pasaporte: 'Passport',
    heroe1: 'Your Panama,',
    heroe2: 'stamp by stamp.',
    notaConteo: (c, n) => (c === 0 ? 'the first one awaits' : `${c} of ${n}! good start`),
    lineaSerie: (c, n) =>
      c === 0 ? 'Still blank. The first one is the one you remember.' : c === n ? 'Closed! All yours.' : `${n - c} more to close it.`,
    sellada: (n) => `${n}, stamped`,
    nav: { mapa: 'Map', pasaporte: 'Passport', sellar: 'Stamp', recuerdos: 'Memories', perfil: 'Profile' },
    pronto: 'Coming soon',
    tuMapa: 'Your map',
    esquema: 'Diagram · not to scale',
    filtro: 'Filter series',
    todas: 'All',
    estuviste: 'you were here!',
    siguienteMapa: 'next',
    sellado: 'stamped',
    proximo: 'Your next stamp',
    mapaAria: (n) => `Diagram of the ${n} series and its places, in series order`,
    ordenNota: 'Places follow the order of the series, not their real position.'
  }
};

const MESES = {
  es: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
};

// ---------- Estado guardado en el teléfono ----------
function cargarEstado() {
  try {
    const e = JSON.parse(localStorage.getItem(CLAVE)) || {};
    return { lang: e.lang === 'en' ? 'en' : 'es', conseguidas: e.conseguidas || {} };
  } catch {
    return { lang: 'es', conseguidas: {} };
  }
}
function guardarEstado() {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(estado));
  } catch {
    // Sin almacenamiento disponible: el progreso solo dura esta visita.
  }
}
const estado = cargarEstado();
const t = () => TEXTOS[estado.lang];

// ---------- Utilidades ----------
const esc = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
const url = (u) => (/^https?:\/\//.test(u) ? esc(u) : '#');
const dos = (n) => String(n).padStart(2, '0');

function fecha(iso) {
  if (!iso) return '';
  const [a, m, d] = iso.split('-').map(Number);
  const mes = MESES[estado.lang][m - 1];
  return estado.lang === 'en' ? `${d} ${mes} ${a}` : `${d} ${mes} ${a}`;
}

function coordTexto(c) {
  if (!c) return null;
  return `${c.lat.toFixed(4)}, ${c.lon < 0 ? '−' : ''}${Math.abs(c.lon).toFixed(4)}`;
}

/** Contorno dentado de estampilla (mismo cálculo que el lienzo de diseño). */
function perforacion(w, h, p, r) {
  const nx = Math.round(w / p), ny = Math.round(h / p), px = w / nx, py = h / ny;
  const f = (n) => n.toFixed(2);
  let d = 'M0,0';
  for (let i = 0; i < nx; i++) { const c = px * (i + 0.5); d += ` L${f(c - r)},0 A${r},${r} 0 0 0 ${f(c + r)},0`; }
  d += ` L${w},0`;
  for (let i = 0; i < ny; i++) { const c = py * (i + 0.5); d += ` L${w},${f(c - r)} A${r},${r} 0 0 0 ${w},${f(c + r)}`; }
  d += ` L${w},${h}`;
  for (let i = 0; i < nx; i++) { const c = w - px * (i + 0.5); d += ` L${f(c + r)},${h} A${r},${r} 0 0 0 ${f(c - r)},${h}`; }
  d += ` L0,${h}`;
  for (let i = 0; i < ny; i++) { const c = h - py * (i + 0.5); d += ` L0,${f(c + r)} A${r},${r} 0 0 0 0,${f(c - r)}`; }
  return d + ' Z';
}
const PERF = perforacion(150, 160, 9.4, 2.8);

const arteUrl = (p) => (p.arte && p.arte.archivo ? new URL(p.arte.archivo, RAIZ).href : null);
const lineaUrl = (p) => (arteUrl(p) ? arteUrl(p).replace(/\.png$/, '_linea.png') : null);

/** Espacio vacío: estampilla blanca, marco punteado, silueta en línea si existe, y el número. */
let contadorMascaras = 0;
function estampillaVacia(p, numero, alt) {
  const linea = lineaUrl(p);
  // La línea se pinta con la tinta de la serie en que aparece, no con la del archivo.
  const id = `linea-${++contadorMascaras}`;
  return `
    <svg viewBox="0 0 150 160" role="img" aria-label="${esc(alt)}">
      <path d="${PERF}" fill="#FFFFFF"/>
      <rect x="14" y="14" width="122" height="132" fill="none" stroke="var(--serie)" stroke-opacity="0.28" stroke-width="1.4" stroke-dasharray="4 4"/>
      ${
        linea
          ? `<mask id="${id}" mask-type="alpha"><image href="${esc(linea)}" x="20" y="18" width="110" height="121" preserveAspectRatio="xMidYMid meet"/></mask>
             <rect x="20" y="18" width="110" height="121" fill="var(--serie)" fill-opacity="0.42" mask="url(#${id})"/>`
          : ''
      }
      <text x="128" y="139" text-anchor="end" font-family="'Bricolage Grotesque', sans-serif" font-size="15" font-weight="800" fill="var(--serie)" fill-opacity="0.75">${esc(numero)}</text>
    </svg>`;
}

function estampilla(p, numero, conseguida) {
  const nombre = p.nombre[estado.lang];
  const arte = arteUrl(p);
  if (conseguida && arte) {
    return `
      <div class="estampilla" style="--mascara:url('${esc(arte)}')">
        <img src="${esc(arte)}" alt="${esc(t().altEstampilla(nombre))}">
        <span class="foil" aria-hidden="true"></span>
      </div>`;
  }
  return `<div class="estampilla">${estampillaVacia(p, numero, t().altVacia(nombre))}</div>`;
}

function selectorIdioma(clara = false) {
  return `
    <div class="idioma ${clara ? 'clara' : ''}" role="group" aria-label="Idioma / Language">
      <button type="button" data-lang="es" aria-pressed="${estado.lang === 'es'}">ES</button>
      <button type="button" data-lang="en" aria-pressed="${estado.lang === 'en'}">EN</button>
    </div>`;
}

function pieCuraduria() {
  return `
    <div class="curaduria">
      <p>${t().curaduria}</p>
      <a class="boton-sugerir" href="${ISSUE_URL}" target="_blank" rel="noopener noreferrer">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
        ${t().sugerir}
      </a>
    </div>`;
}

// ---------- Datos ----------
let SERIES = [];
let PARADAS = new Map();

async function cargarContenido() {
  const leer = async (n) => {
    const r = await fetch(new URL(n, CONTENIDO));
    if (!r.ok) throw new Error(`${n}: ${r.status}`);
    return r.json();
  };
  const [s, p] = await Promise.all([leer('series.json'), leer('paradas.json')]);
  SERIES = s.series;
  PARADAS = new Map(p.paradas.map((x) => [x.id, x]));
}

// ---------- Página de lugar ----------
// ---------- Transporte público ----------
const MODO = { metro: 'Metro', metrobus: 'MetroBus' };

function filaTransporte(p) {
  const T = t();
  const L = estado.lang;
  const tp = p.transporte_publico;
  if (!tp) return { k: T.transporte, v: T.transporteSinInvestigar, chip: ['pend', T.porVerificar] };
  if (tp.opciones.length === 0) {
    return { k: T.transporte, v: T.sinTransporte, chip: ['ok', T.conFuente(fecha(tp.ultima_verificacion))], extra: fuentesTransporte(tp) };
  }
  const vistas = new Set(); // una misma indicación (p. ej. la de Albrook) se dice una sola vez
  const opciones = tp.opciones
    .map((o) => {
      const ind = o.indicacion && !vistas.has(o.indicacion[L]) ? o.indicacion[L] : '';
      if (ind) vistas.add(ind);
      const linea = `<strong>${MODO[o.modo]} ${esc(o.ruta)}</strong>${o.nombre_oficial ? ` <span class="ruta-oficial">${esc(o.nombre_oficial)}</span>` : ''}`;
      const pasos = [o.subir_en && `${T.subir} ${esc(o.subir_en)}`, o.bajar_en && `${T.bajar} ${esc(o.bajar_en)}`].filter(Boolean).join(', ');
      return `<li>${linea}${pasos ? `<br>${pasos}.` : ''}${ind ? ` ${esc(ind)}` : ''}</li>`;
    })
    .join('');
  return {
    k: T.transporte,
    v: `<ul class="transporte">${opciones}</ul>`,
    chip: ['ok', T.conFuente(fecha(tp.ultima_verificacion))],
    extra: fuentesTransporte(tp)
  };
}

function fuentesTransporte(tp) {
  const T = t();
  const enlaces = tp.fuentes
    .map((f) => `<a href="${url(f.url)}" target="_blank" rel="noopener noreferrer">${esc(f.titulo)}</a>`)
    .join(' · ');
  return `<dd class="fuente-dato">${T.fuente}: ${enlaces}</dd>${tp.notas ? `<dd class="fuente-dato" lang="es">${esc(tp.notas)}</dd>` : ''}`;
}

/** Texto corto para el mapa: "Metro · 5 de Mayo" o "MetroBus · C642 · C640". */
function resumenTransporte(p) {
  const tp = p.transporte_publico;
  if (!tp || tp.opciones.length === 0) return '';
  const metro = tp.opciones.filter((o) => o.modo === 'metro').map((o) => o.bajar_en || o.subir_en);
  const bus = tp.opciones.filter((o) => o.modo === 'metrobus').map((o) => o.ruta);
  return [metro.length && `Metro · ${metro.join(' · ')}`, bus.length && `MetroBus · ${bus.join(' · ')}`]
    .filter(Boolean)
    .map(esc)
    .join(' / ');
}

function paginaLugar(p) {
  const T = t();
  const L = estado.lang;
  const serie = SERIES.find((s) => s.id === p.serie);
  const i = serie.paradas.indexOf(p.id);
  const n = serie.paradas.length;
  const numero = dos(i + 1);
  const registro = estado.conseguidas[p.id];
  const nombre = p.nombre[L];
  const oficial = p.designacion_oficial;
  const conFuentes = p.fuentes.length > 0;

  const chipPorque = conFuentes
    ? `<span class="chip ok">&check; ${T.conFuentes(fecha(p.ultima_verificacion))}</span><small>${T.fuentesN(p.fuentes.length)}</small>`
    : `<span class="chip pend">${T.porVerificar}</span><small>${T.faltanFuentes}</small>`;

  const aviso =
    p.estado === 'abierto'
      ? ''
      : `<div class="aviso ${p.estado === 'cerrado' ? 'cerrado' : ''}" role="note">
           <strong>${T.avisoTitulo(T.estados[p.estado])}</strong>
           <span>${T.avisos[p.estado]}</span>
         </div>`;

  const filas = [
    {
      k: T.designacion,
      v: oficial
        ? `<a href="${url(oficial.url)}" target="_blank" rel="noopener noreferrer">${esc(oficial.nombre[L])}</a> · ${esc(oficial.tipo)}, ${esc(oficial.codigo)}`
        : T.ninguna,
      chip: oficial ? ['ok', `&check; ${T.confirmado(fecha(p.ultima_verificacion))}`] : ['pend', T.porVerificar]
    },
    {
      k: T.donde,
      v: p.coordenadas ? `${T.coordenadas(coordTexto(p.coordenadas))}${p.radio_m} m.` : T.sinCoordenadas,
      chip: conFuentes && p.coordenadas ? ['ok', `&check; ${T.confirmado(fecha(p.ultima_verificacion))}`] : ['pend', T.porVerificar]
    },
    filaTransporte(p),
    {
      k: T.estadoVisita,
      v: T.estados[p.estado],
      chip: p.estado === 'desconocido' ? ['pend', T.porVerificar] : ['ok', `&check; ${T.confirmado(fecha(p.ultima_verificacion))}`]
    },
    {
      k: T.verificacion,
      v: p.ultima_verificacion ? `${fecha(p.ultima_verificacion)}` : T.sinVerificar,
      sub: p.verificado_por || '',
      chip: p.ultima_verificacion ? null : ['pend', T.porVerificar]
    }
  ];
  if (p.notas) filas.push({ k: T.notas, v: esc(p.notas), clase: 'notas', lang: 'es' });

  const ficha = filas
    .map(
      (f) => `
      <div>
        <dt><span>${f.k}</span>${f.chip ? `<span class="chip ${f.chip[0]}">${f.chip[1]}</span>` : ''}</dt>
        <dd class="${f.clase || ''}"${f.lang && L !== f.lang ? ` lang="${f.lang}"` : ''}>${f.v}</dd>
        ${f.sub ? `<dd class="fuente-dato" lang="es">${esc(f.sub)}</dd>` : ''}
        ${f.extra || ''}
      </div>`
    )
    .join('');

  const vecina = (id, clase, etiqueta) => {
    if (!id) return `<span class="vacia"></span>`;
    const v = PARADAS.get(id);
    const k = serie.paradas.indexOf(id) + 1;
    return `<a class="${clase}" href="#/lugar/${esc(id)}"><small>${etiqueta}</small><b>${dos(k)} · ${esc(v.nombre[L])}</b></a>`;
  };

  const fuentes = conFuentes
    ? `<ol class="fuentes">${p.fuentes
        .map(
          (f) =>
            `<li><a href="${url(f.url)}" target="_blank" rel="noopener noreferrer">${esc(f.titulo)}</a><small>${T.consultada(fecha(f.consultado))}</small></li>`
        )
        .join('')}</ol>`
    : `<p class="pie-texto">${T.sinFuentes}</p>`;

  const accion = registro
    ? `<span class="accion-estado conseguida">${T.conseguida}</span>
       <span class="accion-como">${T.conseguidaEl(fecha(registro.fecha))}</span>`
    : `<span class="accion-estado">${T.porConseguir}</span>
       <span class="accion-como">${T.comoSellar(p.radio_m)}</span>
       <div class="accion-botones">
         <button type="button" class="boton" id="ya-llegue">${T.yaLlegue}</button>
         <button type="button" class="boton-qr" aria-label="${T.escanearQr}" id="qr">
           <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#111111" stroke-width="2" aria-hidden="true"><path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM14 18h2M18 14h2"/></svg>
         </button>
       </div>
       <span class="accion-nota">${T.notaDemo}</span>`;

  return `
    <article style="--serie:${esc(serie.presentacion.color)}">
      <section class="heroe">
        <div class="barra">
          <a class="pildora" href="#/">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>${T.pasaporte}
          </a>
          ${selectorIdioma()}
        </div>
        <span class="heroe-numero" aria-hidden="true">${numero}</span>
        <span class="sel heroe-serie">${esc(serie.nombre[L])} · ${T.parada(numero, dos(n))}</span>
        <div class="heroe-escena">
          ${estampilla(p, numero, Boolean(registro))}
          ${registro ? '' : `<span class="mano heroe-nota">${T.aquiVaLaTuya}</span>`}
        </div>
        <h1 class="heroe-titulo ${nombre.length > 22 ? 'largo' : ''}">${esc(nombre)}</h1>
      </section>

      ${p.arte && p.arte.tipo === 'provisional-ia' ? `<p class="nota-arte">${T.notaArte}</p>` : ''}

      <section class="bloque">
        <p class="porque">${esc(p.descripcion[L])}</p>
        <div class="chips">${chipPorque}</div>
      </section>

      ${aviso}

      <section class="accion">${accion}</section>

      <section class="bloque" style="padding-top:40px">
        <span class="sel" style="display:block;color:var(--serie)">${T.antesDeIr}</span>
        <h2 class="h2" style="margin-top:8px">${T.loQueSabemos}</h2>
        <dl class="ficha">${ficha}</dl>
      </section>

      <nav class="vecinas" aria-label="${T.vecinas}">
        ${vecina(serie.paradas[i - 1], 'anterior', `&larr; ${T.anterior}`)}
        ${vecina(serie.paradas[i + 1], 'siguiente', `${T.siguiente} &rarr;`)}
      </nav>

      <footer class="pie">
        <span class="sel" style="display:block;color:var(--texto-2)">${T.fuentes}</span>
        ${fuentes}
        <p class="pie-texto">${T.notaFuentes}</p>
        ${pieCuraduria()}
      </footer>
    </article>`;
}

// ---------- Pasaporte ----------
const GIROS = [-3, 2, 1.5, -2, -1.5, 2, -2, 1.5];

/** Matasellos generado por código: doble anillo, lugar arriba, PANAMÁ abajo, fecha en banda blanca. */
function matasellos(texto, iso, id) {
  const [a, m, d] = iso.split('-');
  // En el arco solo cabe el nombre corto: lo que va antes del primer "·".
  const corto = texto.split('·')[0].trim();
  const lugar = esc(corto.length > 14 ? corto.slice(0, 13) + '…' : corto);
  return `
    <svg class="matasellos" viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <path id="${id}-a" d="M18,50 A32,32 0 0 1 82,50"/>
        <path id="${id}-b" d="M14,50 A36,36 0 0 0 86,50"/>
      </defs>
      <circle cx="50" cy="50" r="45" fill="none" stroke="#5B3F8C" stroke-width="3.4"/>
      <circle cx="50" cy="50" r="38" fill="none" stroke="#5B3F8C" stroke-width="1.5"/>
      <text font-family="Bricolage Grotesque, sans-serif" font-size="8.5" font-weight="700" letter-spacing="1" fill="#5B3F8C"><textPath href="#${id}-a" startOffset="50%" text-anchor="middle">${lugar}</textPath></text>
      <text font-family="Bricolage Grotesque, sans-serif" font-size="8.5" font-weight="700" letter-spacing="1.5" fill="#5B3F8C"><textPath href="#${id}-b" startOffset="50%" text-anchor="middle">PANAMÁ</textPath></text>
      <rect x="5" y="41" width="90" height="18" fill="#FFFFFF" fill-opacity="0.8"/>
      <text x="50" y="54.5" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-size="12" font-weight="700" fill="#5B3F8C">${d}·${m}·${a.slice(2)}</text>
    </svg>`;
}

function hueco(p, j, serie) {
  const L = estado.lang;
  const registro = estado.conseguidas[p.id];
  const arte = arteUrl(p);
  const nombre = p.nombre[L];
  const numero = dos(j + 1);
  const cara =
    registro && arte
      ? `<span class="hueco-arte" style="--mascara:url('${esc(arte)}')">
           <img src="${esc(arte)}" alt="${esc(t().sellada(nombre))}">
           <span class="foil" aria-hidden="true"></span>
           ${matasellos(p.presentacion.matasellos, registro.fecha, `ms-${p.id}`)}
         </span>`
      : `<span class="hueco-arte">${estampillaVacia(p, numero, registro ? t().sellada(nombre) : t().altVacia(nombre))}
           ${registro ? matasellos(p.presentacion.matasellos, registro.fecha, `ms-${p.id}`) : ''}</span>`;
  return `
    <a class="hueco" href="#/lugar/${esc(p.id)}" style="--giro:${GIROS[j % GIROS.length]}deg">
      ${cara}
      <span class="hueco-nombre">${esc(nombre)}</span>
    </a>`;
}

function barraNavegacion(activa) {
  const T = t();
  const icono = {
    mapa: '<path d="M9 18l-6 3V6l6-3 6 3 6-3v15l-6 3-6-3z"/><path d="M9 3v15M15 6v15"/>',
    pasaporte: '<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="11" r="3.2"/><path d="M9 17h6"/>',
    recuerdos: '<rect x="3" y="6" width="18" height="14" rx="2"/><circle cx="12" cy="13" r="3.5"/><path d="M8 6l1.5-2h5L16 6"/>',
    perfil: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>'
  };
  const puesto = (k) => {
    const svg = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">${icono[k]}</svg>`;
    const destino = { mapa: '#/mapa', pasaporte: '#/' }[k];
    if (destino) {
      return `<a class="nav-puesto" href="${destino}"${k === activa ? ' aria-current="page"' : ''}>${svg}<span>${T.nav[k]}</span></a>`;
    }
    return `<button type="button" class="nav-puesto" aria-disabled="true" title="${T.pronto}">${svg}<span>${T.nav[k]}</span></button>`;
  };
  return `
    <nav class="nav" aria-label="Principal">
      ${puesto('mapa')}
      ${puesto('pasaporte')}
      <button type="button" class="nav-sellar" aria-disabled="true" aria-label="${T.nav.sellar} · ${T.pronto}" title="${T.pronto}">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M8 3h8v5l-2 3h-4L8 8z"/><path d="M5 14h14v3H5z"/><path d="M7 20h10"/></svg>
      </button>
      ${puesto('recuerdos')}
      ${puesto('perfil')}
    </nav>`;
}

function paginaPasaporte() {
  const T = t();
  const L = estado.lang;
  const todas = SERIES.flatMap((s) => s.paradas);
  const total = todas.length;
  const hechas = todas.filter((id) => estado.conseguidas[id]).length;

  const paginas = SERIES.map((s, k) => {
    const c = s.paradas.filter((id) => estado.conseguidas[id]).length;
    const n = s.paradas.length;
    const huecos = s.paradas.map((id, j) => hueco(PARADAS.get(id), j, s)).join('');
    return `
      <section class="pagina" style="--serie:${esc(s.presentacion.color)};z-index:${k + 1}" aria-label="${esc(s.nombre[L])}">
        <div class="pagina-cabeza">
          <div class="pagina-textos">
            <span class="pagina-conteo">${T.serie} ${dos(k + 1)} · ${c}/${n}</span>
            <h2>${esc(s.nombre[L])}</h2>
            <span class="pagina-linea">${T.lineaSerie(c, n)}</span>
          </div>
          <span class="pagina-numero" aria-hidden="true">${dos(k + 1)}</span>
        </div>
        <div class="rejilla">${huecos}</div>
      </section>`;
  }).join('');

  return `
    <header class="cabecera">
      <img src="${new URL('assets/logo/gorgona_wordmark_corto_app.svg', RAIZ).href}" alt="Gorgona">
      ${selectorIdioma(true)}
    </header>
    <section class="portada" style="--serie:${esc(SERIES[0].presentacion.color)}">
      <h1>${T.heroe1}<br>${T.heroe2}</h1>
      <p class="mano portada-nota">${T.notaConteo(hechas, total)}</p>
    </section>
    <div class="album">${paginas}</div>
    <footer class="pie pie-pasaporte">${pieCuraduria()}</footer>
    ${barraNavegacion('pasaporte')}`;
}

// ---------- Mapa (esquema) ----------
let filtroMapa = 'todas';
const FILA = 84; // alto de cada parada en el esquema

/** La parada más reciente que el visitante selló, o null. */
function ultimaSellada() {
  let mejor = null;
  for (const [id, r] of Object.entries(estado.conseguidas)) {
    if (PARADAS.has(id) && (!mejor || r.fecha > mejor.r.fecha)) mejor = { id, r };
  }
  return mejor ? mejor.id : null;
}

/** Lo que toca después: la primera parada pendiente de la serie filtrada,
 *  o de la serie del último sello, o de la primera serie con pendientes. */
function proximaParada() {
  const ultima = ultimaSellada();
  const orden = filtroMapa !== 'todas'
    ? SERIES.filter((s) => s.id === filtroMapa)
    : [...SERIES].sort((a, b) => (b.paradas.includes(ultima) ? 1 : 0) - (a.paradas.includes(ultima) ? 1 : 0));
  for (const s of orden) {
    const j = s.paradas.findIndex((id) => !estado.conseguidas[id]);
    if (j >= 0) return { serie: s, parada: PARADAS.get(s.paradas[j]), j };
  }
  return null;
}

function lineaSerie(s, k, proxima, ultima) {
  const T = t();
  const L = estado.lang;
  const n = s.paradas.length;
  const alto = n * FILA;
  // El trazo serpentea entre dos columnas para leerse como ruta, no como lista.
  const xs = s.paradas.map((_, j) => (j % 2 === 0 ? 24 : 52));
  const ys = s.paradas.map((_, j) => j * FILA + FILA / 2);
  let d = `M${xs[0]},${ys[0] - FILA / 2 + 6}L${xs[0]},${ys[0]}`;
  for (let j = 1; j < n; j++) {
    const m = (ys[j - 1] + ys[j]) / 2;
    d += ` C${xs[j - 1]},${m} ${xs[j]},${m} ${xs[j]},${ys[j]}`;
  }
  d += ` L${xs[n - 1]},${ys[n - 1] + FILA / 2 - 6}`;

  const puntos = s.paradas.map((id, j) => {
    const x = xs[j], y = ys[j];
    if (estado.conseguidas[id]) {
      return `${id === ultima ? `<circle class="pulso" cx="${x}" cy="${y}" r="11" fill="var(--serie)"/>` : ''}
        <circle cx="${x}" cy="${y}" r="13" fill="var(--serie)" stroke="#FFFFFF" stroke-width="4"/>
        <path d="M${x - 6} ${y}l4 4 8-8" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
    }
    const esProx = proxima && proxima.parada.id === id;
    return `<circle cx="${x}" cy="${y}" r="${esProx ? 12 : 10}" fill="#FFFFFF" stroke="var(--serie)" stroke-width="${esProx ? 6 : 5}"/>`;
  }).join('');

  const filas = s.paradas.map((id, j) => {
    const p = PARADAS.get(id);
    const num = dos(j + 1);
    let detalle = `<span class="parada-num">${num}</span>`;
    if (id === ultima) detalle = `<span class="mano parada-mano">${T.estuviste}</span>`;
    else if (estado.conseguidas[id]) detalle = `<span class="parada-num tinta">${num} · ${T.sellado}</span>`;
    else if (proxima && proxima.parada.id === id) detalle = `<span class="parada-num tinta">${num} · ${T.siguienteMapa}</span>`;
    const bus = resumenTransporte(p);
    return `
      <a class="parada" href="#/lugar/${esc(id)}" style="height:${FILA}px">
        <span class="parada-nombre">${esc(p.nombre[L])}</span>
        ${detalle}
        ${bus ? `<span class="parada-bus"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M8 21l1.5-4M16 21l-1.5-4"/></svg>${bus}</span>` : ''}
      </a>`;
  }).join('');

  const c = s.paradas.filter((id) => estado.conseguidas[id]).length;
  return `
    <section class="ruta" style="--serie:${esc(s.presentacion.color)}" aria-label="${esc(s.nombre[L])}">
      <h2 class="ruta-titulo"><span>${T.serie} ${dos(k + 1)} · ${c}/${n}</span>${esc(s.nombre[L])}</h2>
      <div class="ruta-cuerpo">
        <svg class="ruta-trazo" viewBox="0 0 76 ${alto}" width="76" height="${alto}" role="img" aria-label="${esc(T.mapaAria(s.nombre[L]))}">
          <path d="${d}" fill="none" stroke="var(--serie)" stroke-width="12" stroke-linecap="round"/>
          ${puntos}
        </svg>
        <div class="ruta-paradas">${filas}</div>
      </div>
    </section>`;
}

function paginaMapa() {
  const T = t();
  const L = estado.lang;
  const ultima = ultimaSellada();
  const proxima = proximaParada();
  const visibles = SERIES.map((s, k) => [s, k]).filter(([s]) => filtroMapa === 'todas' || s.id === filtroMapa);
  const chip = (id, texto, color) =>
    `<button type="button" class="chip-filtro" data-filtro="${esc(id)}" aria-pressed="${filtroMapa === id}" style="--serie:${esc(color)}">${esc(texto)}</button>`;

  const tarjeta = proxima
    ? `<a class="proximo" href="#/lugar/${esc(proxima.parada.id)}" style="--serie:${esc(proxima.serie.presentacion.color)}">
         <span class="proximo-estampilla" aria-hidden="true">${estampillaVacia(proxima.parada, dos(proxima.j + 1), '')}</span>
         <span class="proximo-textos">
           <span class="proximo-sel">${T.proximo}</span>
           <span class="proximo-nombre">${esc(proxima.parada.nombre[L])}</span>
         </span>
         <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>
       </a>`
    : '';

  return `
    <header class="mapa-cabeza">
      <h1>${T.tuMapa}</h1>
      <span class="esquema">${T.esquema}</span>
    </header>
    <div class="filtros" role="group" aria-label="${T.filtro}">
      ${chip('todas', T.todas, '#111111')}
      ${SERIES.map((s) => chip(s.id, s.nombre[L], s.presentacion.color)).join('')}
    </div>
    <p class="mapa-nota">${T.ordenNota}</p>
    <div class="mapa${proxima ? ' con-proximo' : ''}">${visibles.map(([s, k]) => lineaSerie(s, k, proxima, ultima)).join('')}</div>
    ${tarjeta}
    <div style="--serie:${esc((proxima ? proxima.serie : SERIES[0]).presentacion.color)}">${barraNavegacion('mapa')}</div>`;
}

// ---------- Enrutado y eventos ----------
const app = document.getElementById('app');

function pintar() {
  document.documentElement.lang = estado.lang;
  const ruta = location.hash.match(/^#\/lugar\/([a-z0-9-]+)$/);
  if (ruta) {
    const p = PARADAS.get(ruta[1]);
    app.innerHTML = p ? paginaLugar(p) : `<p class="bloque">${t().noEncontrado} <a href="#/">${t().pasaporte}</a></p>`;
    document.title = p ? `${p.nombre[estado.lang]} · Gorgona` : 'Gorgona';
  } else if (location.hash === '#/mapa') {
    app.innerHTML = paginaMapa();
    document.title = `${t().tuMapa} · Gorgona`;
  } else {
    app.innerHTML = paginaPasaporte();
    document.title = `Gorgona · ${t().titulo}`;
  }
}

app.addEventListener('click', (e) => {
  const idioma = e.target.closest('[data-lang]');
  if (idioma) {
    estado.lang = idioma.dataset.lang;
    guardarEstado();
    pintar();
    return;
  }
  const filtro = e.target.closest('[data-filtro]');
  if (filtro) {
    filtroMapa = filtro.dataset.filtro;
    pintar();
    return;
  }
  if (e.target.closest('#ya-llegue')) {
    const id = location.hash.split('/').pop();
    estado.conseguidas[id] = { fecha: new Date().toISOString().slice(0, 10), metodo: 'demo' };
    guardarEstado();
    pintar();
  }
});

window.addEventListener('hashchange', () => {
  pintar();
  window.scrollTo(0, 0);
});

try {
  await cargarContenido();
  pintar();
} catch (err) {
  app.innerHTML = `<p class="bloque">${t().errorCarga}</p>`;
  console.error(err);
}
