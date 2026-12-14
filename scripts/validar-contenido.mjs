#!/usr/bin/env node
/**
 * Valida contenido/series.json y contenido/paradas.json contra el modelo de
 * docs/CONTENIDO.md. Sin dependencias: solo Node (18 o superior).
 *
 * Uso:  node scripts/validar-contenido.mjs [carpeta]
 *       (por defecto la carpeta es contenido/ en la raíz del repo)
 * Termina con código 1 si encuentra algún error.
 */
import { readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ESTADOS = ['abierto', 'en restauración', 'cerrado', 'desconocido'];
export const TIPOS_ARTE = ['provisional-ia', 'artista'];
export const MODOS_TRANSPORTE = ['metro', 'metrobus'];
// Caja que contiene el territorio de Panamá (con un margen pequeño).
export const PANAMA = { latMin: 7.0, latMax: 9.75, lonMin: -83.1, lonMax: -77.1 };

const FECHA = /^\d{4}-\d{2}-\d{2}$/;
const ID = /^[a-z0-9]+(-[a-z0-9]+)*$/;

const esTexto = (v) => typeof v === 'string' && v.trim().length > 0;
const esBilingue = (v) => v && typeof v === 'object' && esTexto(v.es) && esTexto(v.en);
// Date.parse acepta días imposibles (2026-02-31 se vuelve 3 de marzo): se compara ida y vuelta.
const esFecha = (v) => {
  if (typeof v !== 'string' || !FECHA.test(v)) return false;
  const [a, m, d] = v.split('-').map(Number);
  const f = new Date(Date.UTC(a, m - 1, d));
  return f.getUTCFullYear() === a && f.getUTCMonth() === m - 1 && f.getUTCDate() === d;
};
const esUrl = (v) => {
  if (!esTexto(v)) return false;
  try {
    const u = new URL(v);
    return u.protocol === 'https:' || u.protocol === 'http:';
  } catch {
    return false;
  }
};

function validarFuente(f, donde, errores) {
  if (!f || typeof f !== 'object') return errores.push(`${donde}: la fuente no es un objeto`);
  if (!esTexto(f.titulo)) errores.push(`${donde}: falta el título`);
  if (!esUrl(f.url)) errores.push(`${donde}: URL ausente o inválida`);
  if (!esFecha(f.consultado)) errores.push(`${donde}: falta la fecha de consulta (AAAA-MM-DD)`);
}

/** Campo opcional: si no está, no se ha investigado. Si está, cada dato lleva fuente y fecha,
 *  porque las rutas de transporte cambian. Una lista de opciones vacía significa
 *  "se investigó y no hay Metro ni MetroBus cerca". */
function validarTransporte(t, d, errores) {
  if (t === undefined) return;
  if (!t || typeof t !== 'object') return errores.push(`${d}: transporte_publico debe ser un objeto`);
  if (!Array.isArray(t.opciones)) errores.push(`${d}: transporte_publico necesita una lista de opciones (puede estar vacía)`);
  else {
    t.opciones.forEach((o, j) => {
      const dd = `${d}, transporte ${j + 1}`;
      if (!o || typeof o !== 'object') return errores.push(`${dd}: no es un objeto`);
      if (!MODOS_TRANSPORTE.includes(o.modo)) errores.push(`${dd}: modo inválido "${o.modo}" (usa ${MODOS_TRANSPORTE.join(' o ')})`);
      if (!esTexto(o.ruta)) errores.push(`${dd}: falta la ruta o línea`);
      for (const k of ['nombre_oficial', 'subir_en', 'bajar_en']) {
        if (o[k] !== null && !esTexto(o[k])) errores.push(`${dd}: ${k} debe ser texto o null`);
      }
      if (o.subir_en === null && o.bajar_en === null) errores.push(`${dd}: indica al menos dónde subir o dónde bajar`);
      if (o.indicacion !== null && !esBilingue(o.indicacion)) errores.push(`${dd}: la indicación necesita es y en, o null`);
    });
  }
  if (!Array.isArray(t.fuentes) || t.fuentes.length === 0) errores.push(`${d}: transporte_publico necesita al menos una fuente`);
  else t.fuentes.forEach((f, j) => validarFuente(f, `${d}, fuente de transporte ${j + 1}`, errores));
  if (!esFecha(t.ultima_verificacion)) errores.push(`${d}: transporte_publico necesita ultima_verificacion (AAAA-MM-DD)`);
  if (typeof t.notas !== 'string') errores.push(`${d}: transporte_publico necesita notas (puede ser texto vacío)`);
}

function validarParada(p, i, errores) {
  const d = `parada ${p && p.id ? p.id : '#' + i}`;
  if (!p || typeof p !== 'object') return errores.push(`${d}: no es un objeto`);
  if (!esTexto(p.id) || !ID.test(p.id)) errores.push(`${d}: id ausente o con formato inválido (minúsculas, números y guiones)`);
  if (!esTexto(p.serie)) errores.push(`${d}: falta la serie`);
  if (!esBilingue(p.nombre)) errores.push(`${d}: el nombre necesita es y en`);
  if (!esBilingue(p.descripcion)) errores.push(`${d}: la descripción necesita es y en`);

  const notas = typeof p.notas === 'string' ? p.notas : null;
  if (notas === null) errores.push(`${d}: falta el campo notas (puede ser texto vacío)`);
  const pendiente = /pendiente/i.test(notas || '');

  if (p.coordenadas === null) {
    if (!pendiente) errores.push(`${d}: sin coordenadas, las notas deben decir que están pendientes`);
  } else if (!p.coordenadas || typeof p.coordenadas !== 'object') {
    errores.push(`${d}: faltan las coordenadas (usa null si están pendientes)`);
  } else {
    const { lat, lon } = p.coordenadas;
    if (typeof lat !== 'number' || typeof lon !== 'number') {
      errores.push(`${d}: lat y lon deben ser números`);
    } else if (lat < PANAMA.latMin || lat > PANAMA.latMax || lon < PANAMA.lonMin || lon > PANAMA.lonMax) {
      errores.push(`${d}: coordenadas fuera de Panamá (${lat}, ${lon})`);
    }
  }

  if (!Number.isInteger(p.radio_m) || p.radio_m < 10 || p.radio_m > 5000) {
    errores.push(`${d}: radio_m debe ser un entero entre 10 y 5000`);
  }

  if (p.designacion_oficial !== null) {
    const o = p.designacion_oficial;
    if (!o || typeof o !== 'object') errores.push(`${d}: designacion_oficial debe ser un objeto o null`);
    else {
      if (!esTexto(o.tipo)) errores.push(`${d}: la designación oficial necesita tipo`);
      if (!esBilingue(o.nombre)) errores.push(`${d}: la designación oficial necesita nombre es y en`);
      if (!esUrl(o.url)) errores.push(`${d}: la designación oficial necesita una URL válida`);
    }
  }

  if (!Array.isArray(p.fuentes)) errores.push(`${d}: fuentes debe ser una lista`);
  else {
    p.fuentes.forEach((f, j) => validarFuente(f, `${d}, fuente ${j + 1}`, errores));
    if (p.fuentes.length === 0 && esTexto(p.verificado_por)) {
      errores.push(`${d}: tiene verificado_por pero ninguna fuente`);
    }
    if (p.fuentes.length === 0 && !/faltan fuentes/i.test(notas || '')) {
      errores.push(`${d}: sin fuentes, las notas deben decir "faltan fuentes"`);
    }
  }

  if (!ESTADOS.includes(p.estado)) errores.push(`${d}: estado inválido "${p.estado}" (usa ${ESTADOS.join(', ')})`);
  if (p.ultima_verificacion !== null && !esFecha(p.ultima_verificacion)) {
    errores.push(`${d}: ultima_verificacion debe ser AAAA-MM-DD o null`);
  }
  if (p.ultima_verificacion !== null && p.fuentes && p.fuentes.length === 0) {
    errores.push(`${d}: tiene fecha de verificación pero ninguna fuente`);
  }
  if (typeof p.verificado_por !== 'string') errores.push(`${d}: falta verificado_por (puede ser texto vacío)`);

  validarTransporte(p.transporte_publico, d, errores);

  const a = p.arte;
  if (!a || typeof a !== 'object') errores.push(`${d}: falta el objeto arte`);
  else {
    const vacio = a.archivo === '' && a.tipo === '' && a.credito === '';
    if (!vacio) {
      if (!esTexto(a.archivo)) errores.push(`${d}: el arte necesita archivo`);
      if (!TIPOS_ARTE.includes(a.tipo)) errores.push(`${d}: el tipo de arte debe ser ${TIPOS_ARTE.join(' o ')}`);
      if (!esTexto(a.credito)) errores.push(`${d}: el arte necesita crédito`);
    }
  }
}

function validarSerie(s, i, errores) {
  const d = `serie ${s && s.id ? s.id : '#' + i}`;
  if (!s || typeof s !== 'object') return errores.push(`${d}: no es un objeto`);
  if (!esTexto(s.id) || !ID.test(s.id)) errores.push(`${d}: id ausente o con formato inválido`);
  if (!esBilingue(s.nombre)) errores.push(`${d}: el nombre necesita es y en`);
  if (!esBilingue(s.descripcion)) errores.push(`${d}: la descripción necesita es y en`);
  if (!esTexto(s.criterio)) errores.push(`${d}: falta el criterio de selección`);
  if (s.fuente_criterio !== undefined) validarFuente(s.fuente_criterio, `${d}, fuente del criterio`, errores);
  if (!Array.isArray(s.paradas) || s.paradas.length === 0) errores.push(`${d}: la lista de paradas está vacía`);
}

/** Devuelve la lista de errores (vacía si todo está bien). */
export function validarContenido({ series, paradas }) {
  const errores = [];
  if (!Array.isArray(series)) return ['series.json: falta la lista "series"'];
  if (!Array.isArray(paradas)) return ['paradas.json: falta la lista "paradas"'];

  series.forEach((s, i) => validarSerie(s, i, errores));
  paradas.forEach((p, i) => validarParada(p, i, errores));

  const repetidos = (ids) => ids.filter((id, i) => id && ids.indexOf(id) !== i);
  for (const id of new Set(repetidos(series.map((s) => s && s.id)))) errores.push(`id de serie repetido: ${id}`);
  for (const id of new Set(repetidos(paradas.map((p) => p && p.id)))) errores.push(`id de parada repetido: ${id}`);

  const porId = new Map(paradas.filter(Boolean).map((p) => [p.id, p]));
  const serieIds = new Set(series.filter(Boolean).map((s) => s.id));
  const listadas = new Set();
  for (const s of series.filter(Boolean)) {
    for (const pid of s.paradas || []) {
      const p = porId.get(pid);
      if (!p) errores.push(`serie ${s.id}: la parada ${pid} no existe`);
      else if (p.serie !== s.id) errores.push(`serie ${s.id}: la parada ${pid} dice pertenecer a ${p.serie}`);
      if (listadas.has(pid)) errores.push(`la parada ${pid} aparece en más de una serie o repetida`);
      listadas.add(pid);
    }
  }
  for (const p of paradas.filter(Boolean)) {
    if (p.serie && !serieIds.has(p.serie)) errores.push(`parada ${p.id}: la serie ${p.serie} no existe`);
    else if (p.id && !listadas.has(p.id)) errores.push(`parada ${p.id}: no está en la lista de paradas de su serie`);
  }
  return errores;
}

export function leerContenido(carpeta) {
  const leer = (n) => JSON.parse(readFileSync(resolve(carpeta, n), 'utf8'));
  return { series: leer('series.json').series, paradas: leer('paradas.json').paradas };
}

const esPrincipal = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (esPrincipal) {
  const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..');
  const carpeta = resolve(process.argv[2] || resolve(raiz, 'contenido'));
  let errores;
  try {
    errores = validarContenido(leerContenido(carpeta));
  } catch (e) {
    errores = [`no se pudo leer el contenido en ${carpeta}: ${e.message}`];
  }
  if (errores.length) {
    console.error(`Contenido inválido (${errores.length} errores):`);
    for (const e of errores) console.error(`  - ${e}`);
    process.exit(1);
  }
  const { series, paradas } = leerContenido(carpeta);
  console.log(`Contenido válido: ${series.length} series, ${paradas.length} paradas.`);
}
