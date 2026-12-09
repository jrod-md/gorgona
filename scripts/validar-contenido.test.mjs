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
