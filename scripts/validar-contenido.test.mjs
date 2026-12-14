// Pruebas del validador. Correr con:  node --test scripts/validar-contenido.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { validarContenido, leerContenido } from './validar-contenido.mjs';

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..');

function paradaBuena(cambios = {}) {
  return {
    id: 'castillo-prueba',
    serie: 'serie-prueba',
    nombre: { es: 'Castillo de prueba', en: 'Test castle' },
    descripcion: { es: 'Descripción.', en: 'Description.' },
    coordenadas: { lat: 9.3232, lon: -79.9998 },
    radio_m: 200,
    designacion_oficial: null,
    fuentes: [{ titulo: 'Fuente', url: 'https://example.org/fuente', consultado: '2026-12-09' }],
    estado: 'abierto',
    ultima_verificacion: '2026-12-09',
    verificado_por: 'Prueba',
    notas: '',
    arte: { archivo: '', tipo: '', credito: '' },
    ...cambios
  };
}

function contenido(cambiosParada = {}, cambiosSerie = {}) {
  return {
    series: [
      {
        id: 'serie-prueba',
        nombre: { es: 'Serie', en: 'Series' },
        descripcion: { es: 'Descripción.', en: 'Description.' },
        criterio: 'Criterio de prueba.',
        paradas: ['castillo-prueba'],
        ...cambiosSerie
      }
    ],
    paradas: [paradaBuena(cambiosParada)]
  };
}

const falla = (c, patron) => {
  const errores = validarContenido(c);
  assert.ok(errores.length > 0, 'se esperaba al menos un error');
  assert.ok(errores.some((e) => patron.test(e)), `ningún error coincide con ${patron}: ${errores.join(' | ')}`);
};

test('un contenido correcto no tiene errores', () => {
  assert.deepEqual(validarContenido(contenido()), []);
});

test('el contenido real del repositorio es válido', () => {
  assert.deepEqual(validarContenido(leerContenido(resolve(raiz, 'contenido'))), []);
});

test('falta un campo obligatorio', () => {
  falla(contenido({ nombre: { es: 'Solo español' } }), /nombre necesita es y en/);
  falla(contenido({ estado: undefined }), /estado inválido/);
});

test('coordenadas fuera de Panamá', () => {
  falla(contenido({ coordenadas: { lat: 40.4, lon: -3.7 } }), /fuera de Panamá/);
});

test('coordenadas vacías sin marcar como pendientes', () => {
  falla(contenido({ coordenadas: null, notas: 'sin dato' }), /pendientes/);
  assert.deepEqual(validarContenido(contenido({ coordenadas: null, notas: 'Coordenada pendiente.' })), []);
});

test('ids repetidos', () => {
  const c = contenido();
  c.paradas.push(paradaBuena());
  falla(c, /id de parada repetido/);
});

test('fuente sin URL o sin fecha', () => {
  falla(contenido({ fuentes: [{ titulo: 'X', url: 'no es url', consultado: '2026-12-09' }] }), /URL/);
  falla(contenido({ fuentes: [{ titulo: 'X', url: 'https://example.org' }] }), /fecha de consulta/);
});

test('arte sin marcar', () => {
  falla(contenido({ arte: { archivo: 'x.png', tipo: '', credito: '' } }), /tipo de arte/);
  falla(contenido({ arte: { archivo: 'x.png', tipo: 'foto', credito: 'Alguien' } }), /tipo de arte/);
});

test('serie que apunta a una parada inexistente', () => {
  falla(contenido({}, { paradas: ['castillo-prueba', 'no-existe'] }), /no existe/);
});

test('parada sin fuentes debe decirlo en las notas', () => {
  falla(contenido({ fuentes: [], verificado_por: '', ultima_verificacion: null, notas: '' }), /faltan fuentes/);
});

const transporteBueno = (cambios = {}) => ({
  opciones: [
    { modo: 'metrobus', ruta: 'C000', nombre_oficial: 'Ruta de prueba', subir_en: 'Terminal', bajar_en: null, indicacion: null }
  ],
  fuentes: [{ titulo: 'Operador', url: 'https://example.org/rutas', consultado: '2026-12-09' }],
  ultima_verificacion: '2026-12-09',
  notas: '',
  ...cambios
});

test('transporte público correcto, y vacío cuando se investigó y no hay', () => {
  assert.deepEqual(validarContenido(contenido({ transporte_publico: transporteBueno() })), []);
  assert.deepEqual(validarContenido(contenido({ transporte_publico: transporteBueno({ opciones: [] }) })), []);
});

test('transporte público sin fuente o sin fecha', () => {
  falla(contenido({ transporte_publico: transporteBueno({ fuentes: [] }) }), /transporte_publico necesita al menos una fuente/);
  falla(contenido({ transporte_publico: transporteBueno({ ultima_verificacion: null }) }), /necesita ultima_verificacion/);
});

test('opción de transporte inválida', () => {
  const mala = { modo: 'taxi', ruta: '', nombre_oficial: null, subir_en: null, bajar_en: null, indicacion: { es: 'solo es' } };
  const c = contenido({ transporte_publico: transporteBueno({ opciones: [mala] }) });
  falla(c, /modo inválido "taxi"/);
  falla(c, /falta la ruta/);
  falla(c, /al menos dónde subir o dónde bajar/);
  falla(c, /indicación necesita es y en/);
});

test('rechaza fechas imposibles', () => {
  falla(contenido({ ultima_verificacion: '2026-02-31' }), /ultima_verificacion debe ser AAAA-MM-DD/);
  falla(contenido({ fuentes: [{ titulo: 'F', url: 'https://example.org', consultado: '2026-04-31' }] }), /fecha de consulta/);
  assert.deepEqual(validarContenido(contenido({ ultima_verificacion: '2028-02-29' })), []);
});
