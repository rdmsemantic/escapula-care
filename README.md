# EscápulaCare — Guía de Control Escapular

App web estática (*mobile-first*) de consulta sobre la recurrencia de puntos gatillo en trapecios/romboides y rutinas de fortalecimiento, movilidad torácica y estiramientos.

## Cómo abrirla
Sin dependencias ni *build*. Puedes abrir `index.html` directamente en el navegador, aunque **para reproducir los vídeos de YouTube necesitas servirla por HTTP** (YouTube bloquea los *embeds* locales con error 153). Opciones:

```
python -m http.server 8000
# o
npx serve
```

Después abre `http://localhost:8000`. En GitHub Pages, Netlify o cualquier servidor estático funciona directamente; usa rutas relativas, por lo que también funciona en una subcarpeta. Si se abre como archivo local, la pestaña «Vídeo guía» muestra un aviso y un enlace directo a YouTube en lugar del reproductor.


## Estructura
```
escapula-care-app/
├── index.html          # SPA
├── css/styles.css      # Estilos mobile-first
├── js/data.js          # Secciones, músculos, contenido y ejercicios
├── js/components.js    # Render dinámico (tarjetas, filtros, acordeones)
├── js/app.js           # Navegación, filtros y multimedia
└── assets/
    ├── img/            # Ilustraciones estáticas (.jpeg / .jpg / .webp)
    ├── gif/            # Animaciones en bucle (.gif)
    └── videos/         # Clips HTML5 (.mp4)
```

## Multimedia
Cada tarjeta puede mostrar hasta cuatro pestañas: **Ilustración** (imagen estática), **Animación** (GIF, solo si el ejercicio tiene uno), **Vídeo local** (HTML5, opcional) y **Vídeo guía** (YouTube). La app funciona sin archivos multimedia: si falta algo, se muestra un marcador de posición o se oculta la pestaña sin romper la interfaz.

### Ilustraciones ya enlazadas (18)
Estas imágenes de `assets/img/` están asociadas a su ejercicio correspondiente:

- Face pull en polea → Face Pull en polea alta
- Remo sentado en polea baja → Remo sentado en polea baja
- Elevaciones en Y en banco inclinado → Elevaciones en «Y» en banco inclinado
- Pájaros en banco inclinado → Pájaros con mancuernas
- Rotación externa de hombro en polea → Rotación externa en polea
- Face pull con banda elástica → Face Pull con banda
- Remo horizontal con banda elástica → Remo horizontal con banda
- Elevaciones en Y con banda elástica → Elevaciones en «Y» con banda
- Rotación externa con banda elástica → Rotación externa con banda
- Rotación torácica en cuadrupedia → Rotación torácica en cuadrupedia
- Extensión torácica sobre rodillo de espuma → Extensión torácica en foam roller
- Estiramiento de trapecio superior → Inclinación lateral cervical
- Estiramiento hacia la axila → Flexión y rotación hacia la axila
- Estiramiento abrazo manos entrelazadas → Abrazo / manos entrelazadas
- Estiramiento de pectoral en marco de puerta → Estiramiento de pectoral (Movilidad)
- Apertura lateral «libro abierto» → Apertura lateral (open book)
- Enhebrar la aguja → Enhebrar la aguja en cuadrupedia
- Descarga en foam roller longitudinal → Descarga en foam roller (extra)

### GIFs animados ya enlazados (4)
Estos archivos de `assets/gif/` se muestran en la pestaña «Animación»:

- Remo horizontal con banda elástica
- Elevaciones en Y con banda elástica
- Rotación externa de hombro con banda
- Rotación torácica en cuadrupedia

### Ilustraciones pendientes (0)
Todas las ilustraciones están enlazadas.

### Añadir más GIFs
Coloca el archivo en `assets/gif/` y asigna su ruta al campo `gifLocal` del ejercicio en `js/data.js` (p. ej. `gifLocal: "assets/gif/mi-ejercicio.gif"`). Si es `null`, la pestaña «Animación» no aparece.

### Vídeos locales (opcional)
Se mantienen como tercera vía. Para activarlos, añade el `.mp4` en `assets/videos/`; los ejercicios ya tienen la ruta `videoMp4` definida y la pestaña «Vídeo local» está visible. Mientras el archivo no exista, el reproductor muestra la ilustración de portada.

## Pendiente
- **1 ID de YouTube** por localizar: *Elevaciones en «Y» con banda elástica* (`home-elevaciones-y-banda` tiene `youtubeId: null`).
- **Licencia** del contenido (ver Sección 6.4 de la especificación).
