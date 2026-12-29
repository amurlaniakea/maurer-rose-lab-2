<!--
SPDX-License-Identifier: AGPL-3.0-or-later
Copyright (C) 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
-->

# Maurer Rose Lab

[![Deploy to GitHub Pages](https://github.com/amurlaniakea/maurer-rose-lab-2/actions/workflows/pages.yml/badge.svg)](https://github.com/amurlaniakea/maurer-rose-lab-2/actions/workflows/pages.yml)
[![License: AGPL-3.0-or-later](https://img.shields.io/badge/License-AGPL--3.0--or--later-blue.svg)](LICENSE)
[![No dependencies](https://img.shields.io/badge/dependencies-zero-36a98a.svg)](#)

**Laboratorio visual e interactivo para explorar rosas de Maurer, curvas polares y geometría.**

[▶ Abrir aplicación en GitHub Pages](https://amurlaniakea.github.io/maurer-rose-lab-2/) · [Código fuente](https://github.com/amurlaniakea/maurer-rose-lab-2)

![Maurer Rose Lab — captura del simulador](docs/screenshot.png)

---

## Español

### ¿Qué es?

Maurer Rose Lab es una aplicación educativa autocontenida para visualizar las rosas de Maurer en tiempo real. Está construida con HTML5, CSS3, JavaScript Vanilla y Canvas 2D: no utiliza frameworks, paquetes, fuentes remotas ni dependencias externas.

La interfaz permite cambiar entre español, francés e inglés, y entre tema oscuro y claro.

### Modelo matemático

La curva polar base se define como:

```math
r(\theta)=\sin(n\theta)
```

Para la red de Maurer se muestrean 361 puntos, con $k=0,\ldots,360$:

```math
\theta_k = k\,d\,\frac{\pi}{180}, \qquad
r_k = \sin(n\theta_k)
```

y se convierten a coordenadas cartesianas:

```math
x_k=r_k\cos(\theta_k), \qquad y_k=r_k\sin(\theta_k)
```

La aplicación conecta consecutivamente los puntos muestreados, formando 360 segmentos rectos. La rosa base se dibuja como una curva continua independiente. Para un entero positivo $n$, la rosa tiene $n$ pétalos si $n$ es impar y $2n$ si es par.

> Con valores decimales de $d$, el último punto muestreado no tiene por qué coincidir exactamente con el primero. La evolución hipnótica aprovecha valores decimales para producir transiciones suaves.

### Controles

- **n:** frecuencia de la curva, de 1 a 20.
- **d:** salto angular, de 1° a 359°, con paso de 0,1°.
- **Presets:** `n=2, d=39°`, `n=5, d=97°`, `n=6, d=71°`, `n=7, d=19°` y `n=12, d=137.5°`.
- **Color:** neón cian/magenta, espectro arcoíris o fuego/dorado.
- **Capas:** mostrar u ocultar la curva polar base.
- **Trazo:** grosor de 0,5 a 2,5 px y opacidad de 10 a 100 %.
- **Animación:** dibujado línea por línea y evolución hipnótica (incremento de $d$ de 0,02° por fotograma y rotación gradual).
- **Exportación:** imagen PNG de 2400 × 2400 píxeles.

### Uso local

No necesitas instalar paquetes. Abre `index.html` directamente o sirve el directorio con Python:

```bash
python3 -m http.server 8000
```

Abre <http://localhost:8000> en el navegador.

### Pruebas

Requiere Node.js 22 o posterior. Las pruebas utilizan el runner nativo y extraen las funciones matemáticas directamente del JavaScript integrado en `index.html`:

```bash
node --test tests/*.test.js
```

### Despliegue en GitHub Pages

El workflow `.github/workflows/pages.yml` publica el contenido estático del repositorio al hacer push en `main`. En GitHub, comprueba que **Settings → Pages → Build and deployment → Source** esté configurado en **GitHub Actions** si el repositorio no lo activa automáticamente.

### Referencias matemáticas

1. Maurer, P. M. (1987). “A Rose is a Rose...”. *The American Mathematical Monthly*, 94(7), 631–645. [https://doi.org/10.2307/2322215](https://doi.org/10.2307/2322215).
2. Weisstein, E. W. “Maurer Rose”. *Wolfram MathWorld*. [https://mathworld.wolfram.com/MaurerRose.html](https://mathworld.wolfram.com/MaurerRose.html).
3. Knill, O. “Maurer Roses”. Harvard College, Math 21a. [https://people.math.harvard.edu/~knill/teaching/math21a2016/exhibits/rose/index.html](https://people.math.harvard.edu/~knill/teaching/math21a2016/exhibits/rose/index.html).

La referencia de Maurer es el artículo original sobre la construcción; MathWorld y el recurso docente de Harvard se utilizan como apoyo para la definición y la parametrización.

---

## English

### What is it?

Maurer Rose Lab is a self-contained educational application for exploring Maurer roses in real time. It is built with HTML5, CSS3, vanilla JavaScript and Canvas 2D. It uses no frameworks, packages, remote fonts or external dependencies.

The interface supports Spanish, French and English, plus dark and light themes.

### Mathematical model

The base polar curve is:

```math
r(\theta)=\sin(n\theta)
```

The Maurer network samples 361 points, for $k=0,\ldots,360$:

```math
\theta_k = k\,d\,\frac{\pi}{180}, \qquad
r_k = \sin(n\theta_k)
```

The points are converted to Cartesian coordinates:

```math
x_k=r_k\cos(\theta_k), \qquad y_k=r_k\sin(\theta_k)
```

Consecutive samples are connected to form 360 straight segments. The base rose is drawn independently as a continuous curve. For a positive integer $n$, the rose has $n$ petals when $n$ is odd and $2n$ petals when it is even.

> With decimal values of $d$, the last sampled point does not necessarily coincide exactly with the first. Hypnotic evolution uses decimal values to create smooth transitions.

### Controls

- **n:** curve frequency, from 1 to 20.
- **d:** angular step, from 1° to 359°, in 0.1° increments.
- **Presets:** `n=2, d=39°`, `n=5, d=97°`, `n=6, d=71°`, `n=7, d=19°`, and `n=12, d=137.5°`.
- **Color:** cyan/magenta neon, rainbow spectrum or fire/gold.
- **Layers:** show or hide the base polar curve.
- **Stroke:** thickness from 0.5 to 2.5 px and opacity from 10 to 100%.
- **Animation:** line-by-line drawing and hypnotic evolution (increase $d$ by 0.02° per frame and gradual rotation).
- **Export:** 2400 × 2400 pixel PNG image.

### Run locally

No package installation is required. Open `index.html` directly or serve the folder with Python:

```bash
python3 -m http.server 8000
```

Open <http://localhost:8000> in your browser.

### Tests

Requires Node.js 22 or later. Tests use the built-in test runner and extract the mathematical functions directly from the JavaScript embedded in `index.html`:

```bash
node --test tests/*.test.js
```

### GitHub Pages

The `.github/workflows/pages.yml` workflow deploys the static repository contents whenever code is pushed to `main`. In GitHub, check **Settings → Pages → Build and deployment → Source** is set to **GitHub Actions** if the repository does not enable it automatically.

### Mathematical references

1. Maurer, P. M. (1987). “A Rose is a Rose...”. *The American Mathematical Monthly*, 94(7), 631–645. [https://doi.org/10.2307/2322215](https://doi.org/10.2307/2322215).
2. Weisstein, E. W. “Maurer Rose”. *Wolfram MathWorld*. [https://mathworld.wolfram.com/MaurerRose.html](https://mathworld.wolfram.com/MaurerRose.html).
3. Knill, O. “Maurer Roses”. Harvard College, Math 21a. [https://people.math.harvard.edu/~knill/teaching/math21a2016/exhibits/rose/index.html](https://people.math.harvard.edu/~knill/teaching/math21a2016/exhibits/rose/index.html).

Maurer's paper is the original article on the construction; MathWorld and Harvard's teaching resource support the definition and parametrization.

---

## Français

### Présentation

Maurer Rose Lab est une application pédagogique autonome permettant d’explorer les roses de Maurer en temps réel. Elle utilise HTML5, CSS3, JavaScript natif et Canvas 2D, sans framework, paquet, police distante ni dépendance externe.

L’interface est disponible en espagnol, français et anglais, avec des thèmes sombre et clair.

### Modèle mathématique

La courbe polaire de base est définie par :

```math
r(\theta)=\sin(n\theta)
```

Le réseau de Maurer échantillonne 361 points, pour $k=0,\ldots,360$ :

```math
\theta_k = k\,d\,\frac{\pi}{180}, \qquad
r_k = \sin(n\theta_k)
```

Les points sont convertis en coordonnées cartésiennes :

```math
x_k=r_k\cos(\theta_k), \qquad y_k=r_k\sin(\theta_k)
```

Les échantillons consécutifs sont reliés pour former 360 segments droits. La rose de base est dessinée séparément comme une courbe continue. Pour un entier positif $n$, la rose possède $n$ pétales si $n$ est impair et $2n$ pétales s’il est pair.

> Avec une valeur décimale de $d$, le dernier point échantillonné ne coïncide pas nécessairement avec le premier. L’évolution hypnotique utilise ces valeurs décimales pour produire des transitions fluides.

### Commandes

- **n :** fréquence de la courbe, de 1 à 20.
- **d :** pas angulaire, de 1° à 359°, par incréments de 0,1°.
- **Préréglages :** `n=2, d=39°`, `n=5, d=97°`, `n=6, d=71°`, `n=7, d=19°` et `n=12, d=137.5°`.
- **Couleur :** néon cyan/magenta, spectre arc-en-ciel ou feu/doré.
- **Couches :** afficher ou masquer la courbe polaire de base.
- **Trait :** épaisseur de 0,5 à 2,5 px et opacité de 10 à 100 %.
- **Animation :** tracé segment par segment et évolution hypnotique (augmentation de $d$ de 0,02° par image et rotation progressive).
- **Export :** image PNG de 2400 × 2400 pixels.

### Utilisation locale

Aucune installation de paquet n’est nécessaire. Ouvrez directement `index.html` ou servez le dossier avec Python :

```bash
python3 -m http.server 8000
```

Ouvrez <http://localhost:8000> dans votre navigateur.

### Tests

Node.js 22 ou version ultérieure est requis. Les tests utilisent le runner natif et extraient les fonctions mathématiques directement du JavaScript intégré à `index.html` :

```bash
node --test tests/*.test.js
```

### GitHub Pages

Le workflow `.github/workflows/pages.yml` publie le contenu statique du dépôt à chaque push sur `main`. Dans GitHub, vérifiez que **Settings → Pages → Build and deployment → Source** est réglé sur **GitHub Actions** si le dépôt ne l’active pas automatiquement.

### Références mathématiques

1. Maurer, P. M. (1987). « A Rose is a Rose... ». *The American Mathematical Monthly*, 94(7), 631–645. [https://doi.org/10.2307/2322215](https://doi.org/10.2307/2322215).
2. Weisstein, E. W. « Maurer Rose ». *Wolfram MathWorld*. [https://mathworld.wolfram.com/MaurerRose.html](https://mathworld.wolfram.com/MaurerRose.html).
3. Knill, O. « Maurer Roses ». Harvard College, Math 21a. [https://people.math.harvard.edu/~knill/teaching/math21a2016/exhibits/rose/index.html](https://people.math.harvard.edu/~knill/teaching/math21a2016/exhibits/rose/index.html).

L’article de Maurer est la publication originale sur cette construction ; MathWorld et la ressource pédagogique de Harvard complètent la définition et la paramétrisation.

---

## Project information

- **Author:** Pedro Sordo Martínez — [@amurlaniakea](https://github.com/amurlaniakea)
- **Contact:** amurlaniakea@gmail.com
- **License:** [AGPL-3.0-or-later](LICENSE)
- **Repository:** https://github.com/amurlaniakea/maurer-rose-lab-2
- **Tagline:** «Tecnósfera al servicio de la Biósfera.» — «La Paz Es El Camino.»
- **Signature:** [MagoPredator SPAIN](https://dev.to/magopredator)
