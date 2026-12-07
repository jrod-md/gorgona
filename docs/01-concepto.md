# 01 · Concepto

## La idea en una frase

Una app donde el turista colecciona estampillas ilustradas de los lugares de Panamá que visita. Es el modelo de EKITAG (Japón) adaptado al istmo y con una interfaz moderna.

## La referencia: EKITAG

EKITAG es una app gratuita de JR East Marketing & Communications para coleccionar sellos digitales de estaciones en trenes locales de Japón. Su ficha en Google Play hablaba de 56 operadores, 141 líneas y 832 estaciones al 1 de abril de 2024. El sello se obtiene tocando con el teléfono una etiqueta NFC en la estación. Tiene una función llamada "Memory Stamp" que combina el sello con tus fotos, y sellos secretos durante eventos.

Lo que vale la pena copiar:

- Cada lugar tiene su sello propio, agrupado por línea o zona. La pantalla de colección muestra los espacios vacíos, y ese vacío es lo que da ganas de llenarlos.
- Los sellos especiales por temporada o evento.

Lo que conviene evitar, según sus reseñas: una calificación de alrededor de 3.5 estrellas, con quejas de instalación lenta, pantallas en blanco tras actualizar, errores al conseguir sellos en la estación y **sellos que desaparecen después de una actualización**. Para Gorgona, la persistencia de la colección es un requisito, no un detalle.

Fuente: ficha de Google Play `jp.co.jreast.ekitag` (consultada el 7 de diciembre de 2026).

## El hueco frente a Visit Panamá

La página de planificación de viajes del Ministerio de Turismo (tourismpanama.com/plan-your-trip) no tiene ninguna mecánica de juego: ni pasaporte, ni sellos, ni puntos. Además mostraba problemas visibles: un aviso de navegador no soportado, menús muy densos y repetidos, enlaces que llevan a otros lugares (por ejemplo, Naso Tjër Di y Portobelo), erratas y un enlace de descarga a un ancla que quizá no existe. Gorgona no compite en información turística general. Compite en motivo para ir y volver.

La misma página promociona ahora una app oficial, **Visit Panamá** (Google Play `com.visitwidget.panama`, App Store `id6774341959`). Según su propia descripción sirve para explorar destinos, atracciones y eventos, guardar favoritos, armar itinerarios, ver el clima, recibir recomendaciones según la ubicación y compartir el itinerario (consultado el 7 de diciembre de 2026). Ninguno de esos beneficios es una mecánica de colección. INFERENCIA: el identificador `com.visitwidget` sugiere que está hecha sobre la plataforma de VisitWidget, una plantilla que usan oficinas de turismo de varios destinos; no se verificó con el proveedor.

## Cómo se obtiene un sello

1. **GPS (principal).** Al entrar en el radio del lugar, la app verifica la ubicación y entrega el sello.
2. **QR (respaldo).** Si el GPS falla o hay poca señal, se escanea un código QR físico en el sitio.

Sobre fraude: el GPS se puede falsear. Para el concept basta con mencionarlo. Si el proyecto crece, la validación del lado del servidor (precisión, velocidad entre sellos, QR rotativos) es la parte técnica con más fondo del proyecto.

## El momento clave: recibir el sello

Al llegar, la estampilla del lugar aparece en el pasaporte y encima cae un **matasellos circular en tinta violeta**, con el nombre del lugar en arco y la fecha de la visita. Ese gesto sale directamente de los sobres de primer día de 1953 que José fotografió en el museo.

## Estampillas: muchas, con una sola plantilla

Cada lugar tiene su estampilla y se agrupan por series (región, provincia o ruta). Para el concept no hacen falta todas: alcanza con **una estampilla terminada** (por ejemplo, Casco Antiguo) y **una plantilla de marco común** (mismo dentado, misma banda, mismo tamaño). Las demás aparecen como siluetas o espacios por descubrir. A futuro, José quiere contratar artistas para ilustrarlas. La plantilla es lo que se les entrega para que todas salgan coherentes, y conviene dejar por escrito que la cesión de derechos del arte es suya.

## Comarcas

Las comarcas pueden aparecer como **contenido**: sellos de turismo comunitario, explicando las reglas de visita de cada comarca y, si el proyecto se vuelve real, con permiso de sus autoridades. **No como marca ni como decoración** (ver `04-decisiones-y-descartes.md`).

## Para quién

Principalmente turistas extranjeros y nacionales con celular. Por eso se diseña primero en formato teléfono y la interfaz es bilingüe.
