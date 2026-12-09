# Vectorización del logo

Estos son los scripts que convirtieron las imágenes de la IA en los SVG de `assets/logo/`.

Requisitos: `pip install vtracer numpy pillow scipy`

```bash
# 1. Separar tintas (azul, rojo, crema) a 3x de resolución
python3 sep.py wordmark_src.png wm 3
python3 sep.py icon_src.png ic 3
# 2. Construir los SVG con los retoques
python3 build_wm.py   # wordmark: quita manchas, refleja el filete, redibuja la estrella
python3 build_ic.py   # ícono: perforación regular, marco recto, arte recortado al marco
```

Los parámetros clave (perforación con paso de 47.2 y radio de 14.6, marco de 7.8 de grosor, eje del filete en x = 688.17) están en las primeras líneas de cada script.

## Estampillas de lugares

`estampilla_raster.py` monta cada ilustración en la estampilla (desde el 8 dic 2026). La plantilla `plantilla_estampilla.svg` pone el papel con dentado y el marco rojo; la escena va incrustada como imagen, con el papel llevado a blanco y los oscuros acercados al azul marino. Genera también la versión de línea en la tinta de la serie. Parámetros en `assets/estampillas/PARAMETROS.md`.

`estampilla_lugar.py` es el método anterior, que vectorizaba la escena en línea azul marino y planos de color. Se dejó de usar porque perdía el cielo degradado, los grises medios y la forma de los objetos. La línea de grabado se separa a 3x y se vectoriza en azul marino. El color de debajo se reduce a planos planos de una paleta cerrada (cielo, agua, hoja, teja) y va desplazado 2.5 × 1.8 como registro de imprenta. Requiere además `opencv-python-headless`.

```bash
python estampilla_lugar.py fuente.webp salida.svg 60 "Gorgona" --agua 0.69-1
python estampilla_lugar.py fuente.webp salida.svg 100 "Puente de Gamboa" --cielo 0-0.5 --mar 0.55-1 --borrar "130,505,200,640;390,555,420,605;825,530,875,600"
```

Los parámetros de ese método anterior quedaron en el historial de Git de `assets/estampillas/PARAMETROS.md`.
