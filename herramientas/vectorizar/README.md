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
