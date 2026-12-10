/* =============================================================
   EscápulaCare — Base de datos estructurada (secciones, músculos,
   contenido de diagnóstico y catálogo de ejercicios).
   Sin dependencias. Este archivo se carga antes que components.js
   y app.js, y expone las constantes en el ámbito global.
   ============================================================= */

/* ---- 1. Secciones de navegación (bottom nav) ----------------- */
const SECCIONES = [
  {
    id: "fortalecimiento",
    titulo: "Fortalecer",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 6.5v11"/><path d="M17.5 6.5v11"/><path d="M3 9v6"/><path d="M21 9v6"/><path d="M6.5 12h11"/></svg>'
  },
  {
    id: "movilidad",
    titulo: "Movilidad",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/></svg>'
  },
  {
    id: "estiramiento",
    titulo: "Estirar",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 8 4 4-4 4"/><path d="M2 12h20"/><path d="m6 8-4 4 4 4"/></svg>'
  },
  {
    id: "diagnostico",
    titulo: "Diagnóstico",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.29 1.51 4.04 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/></svg>'
  }
];

/* ---- 2. Lista canónica de músculos (para el filtro) ---------- */
const MUSCULOS = [
  "Trapecio superior",
  "Trapecio medio",
  "Trapecio inferior",
  "Romboides",
  "Deltoides posterior",
  "Manguito rotador",
  "Elevador de la escápula",
  "Pectoral",
  "Columna torácica",
  "Oblicuos / intercostales"
];

/* ---- 3. Seguridad clínica compartida ------------------------- */
const RED_FLAGS = [
  "Dolor irradiado al brazo, la mano o la cabeza.",
  "Debilidad progresiva, pérdida de fuerza o de sensibilidad (hormigueo/parestesias).",
  "Dolor que empeora con el ejercicio o que no cede tras el descanso.",
  "Síntomas neurológicos: mareo, vértigo o alteraciones visuales.",
  "Dolor torácico o dificultad respiratoria."
];

const CONTRAINDICACIONES = [
  "Postoperatorio reciente de columna cervical, hombro o tórax sin alta médica.",
  "Lesión aguda, inflamación activa o fractura no consolidada en la zona.",
  "Enfermedad inflamatoria, infecciosa o tumoral activa.",
  "Patología cardiovascular o respiratoria no controlada (de cara al esfuerzo).",
  "Embarazo (consultar antes de realizar los ejercicios)."
];

/* ---- 4. Pautas generales, calentamiento y progresión ---------- */
const PAUTAS = [
  { k: "Frecuencia recomendada", v: "2–3 veces/semana en días no consecutivos." },
  { k: "Tempo de ejecución", v: "2-1-3 (2 s concéntrica, 1 s pausa isométrica juntando escápulas, 3 s excéntrica)." },
  { k: "Regla técnica", v: "«Meter los omóplatos en los bolsillos traseros del pantalón» (evitar encoger hombros)." },
  { k: "Escala de esfuerzo (RPE)", v: "Trabaja en RPE 6–7/10. El esfuerzo muscular es aceptable; el dolor (agudo, articular o irradiado) no lo es." }
];

const CALENTAMIENTO = [
  "Movilidad cervical suave (rotaciones e inclinaciones sin forzar): 30–60 s.",
  "Círculos y balanceos de hombros: 30–60 s.",
  "Activación escapular ligera (retracción suave «meter omóplatos»): 1–2 series × 8–10 reps sin carga."
];

const PROGRESION = [
  "Semana 1–2: dominar la técnica con carga mínima (RPE 5–6).",
  "Después: subir primero repeticiones (hasta el rango alto), luego series y, por último, resistencia (banda más fuerte o más peso).",
  "Regla: aumentar solo cuando completes todas las series con buena técnica y sin dolor.",
  "Bandas: progresar de banda con menos a más resistencia por color/grosor."
];

/* ---- 5. Contenido del apartado de diagnóstico ---------------- */
const DIAGNOSTICO = [
  {
    id: "mecanismo",
    titulo: "Mecanismo de recurrencia (el botón de reinicio)",
    tipo: "parrafos",
    contenido: [
      "El alivio del síntoma (punción seca o terapia manual) no elimina la sobrecarga mecánica que lo genera.",
      "Si no se corrige la causa, el punto gatillo reaparece días después: es como pulsar el botón de reinicio de un problema que sigue activo."
    ]
  },
  {
    id: "causas",
    titulo: "Las 4 causas principales y sus soluciones",
    tipo: "items",
    contenido: [
      { titulo: "Fatiga por falta de fuerza/resistencia", texto: "Fortalecer trapecio medio/inferior, romboides y manguito rotador en lugar de solo estirar." },
      { titulo: "Ergonomía y postura mantenida", texto: "Tensión excéntrica prolongada frente al ordenador; ajustar monitor, apoyo de codos y micropausas cada 45–60 min." },
      { titulo: "Rigidez torácica y pectoral acortado", texto: "Compensación dorsal por falta de extensión/rotación torácica." },
      { titulo: "Patrón respiratorio y estrés", texto: "Sobrecarga del trapecio superior como músculo accesorio de la respiración; practicar respiración diafragmática." }
    ]
  },
  {
    id: "checklist",
    titulo: "Checklist para comentar con el fisioterapeuta",
    tipo: "lista",
    contenido: [
      "Ejercicios de activación post-descarga.",
      "Revisión técnica en ejercicios de tirón/empuje.",
      "Descarte de dolor referido cervical bajo (C5-C7)."
    ]
  },
  {
    id: "contraindicaciones",
    titulo: "Contraindicaciones y precauciones",
    tipo: "lista",
    contenido: CONTRAINDICACIONES
  },
  {
    id: "redflags",
    titulo: "Señales de alarma (red flags): cuándo parar y consultar",
    tipo: "lista",
    contenido: RED_FLAGS
  }
];

/* ---- 6. Catálogo de ejercicios -------------------------------- */
const EJERCICIOS = [
  /* ===== FORTALECIMIENTO — GIMNASIO ===== */
  {
    id: "gym-face-pull",
    categoria: "fortalecimiento",
    subcategoria: "gimnasio",
    titulo: "Face Pull en polea alta con rotación externa",
    musculosPrincipales: ["Trapecio medio", "Trapecio inferior", "Romboides"],
    musculosSecundarios: ["Deltoides posterior", "Manguito rotador"],
    dosificacion: { series: "3 series", repeticiones: "12–15 reps", descanso: "60 s", tempo: "2-1-3", tiempoEstimadoMin: 4, rpe: "6–7/10" },
    media: { imagenLocal: "assets/img/gym-face-pull.jpeg", gifLocal: null, videoMp4: "assets/videos/gym-face-pull.mp4", youtubeId: "X-xCQ1gh-kA" },
    pasos: [
      "Coloca una cuerda en la polea a la altura de tu frente o ligeramente por encima.",
      "Agarra los extremos con agarre neutro (pulgares hacia ti) y da un par de pasos atrás.",
      "Tira hacia tu frente separando las manos y rotando los antebrazos hacia atrás.",
      "Haz una pausa de 1 segundo atrás juntando escápulas y regresa lento."
    ],
    claveTecnica: "Mantén los codos a la altura de los hombros (o algo más bajos si notas tensión cervical) y las manos más atrás que los codos."
  },
  {
    id: "gym-remo-polea",
    categoria: "fortalecimiento",
    subcategoria: "gimnasio",
    titulo: "Remo sentado en polea baja (agarre neutro)",
    musculosPrincipales: ["Romboides", "Trapecio medio"],
    musculosSecundarios: ["Deltoides posterior"],
    dosificacion: { series: "3 series", repeticiones: "10–12 reps", descanso: "60–90 s", tempo: "2-1-3", tiempoEstimadoMin: 5, rpe: "6–7/10" },
    media: { imagenLocal: "assets/img/gym-remo-polea.jpeg", gifLocal: null, videoMp4: "assets/videos/gym-remo-polea.mp4", youtubeId: "gfc5NDJrVOk" },
    pasos: [
      "Siéntate con el pecho erguido y los pies apoyados, agarrando la polea con agarre neutro.",
      "Tira del agarre hacia el abdomen manteniendo los codos cerca del cuerpo.",
      "Junta las escápulas al final del movimiento sin encoger los hombros.",
      "Regresa lento controlando la fase excéntrica."
    ],
    claveTecnica: "No balancees el tronco ni encogas los hombros; el movimiento sale de la retracción escapular, no de los brazos."
  },
  {
    id: "gym-elevaciones-y",
    categoria: "fortalecimiento",
    subcategoria: "gimnasio",
    titulo: "Elevaciones en «Y» en banco inclinado (45°)",
    musculosPrincipales: ["Trapecio inferior", "Romboides"],
    musculosSecundarios: ["Deltoides posterior"],
    dosificacion: { series: "3 series", repeticiones: "10–12 reps · 1–3 kg", descanso: "60 s", tempo: "2-1-3", tiempoEstimadoMin: 4, rpe: "6–7/10" },
    media: { imagenLocal: "assets/img/gym-elevaciones-y.jpeg", gifLocal: null, videoMp4: "assets/videos/gym-elevaciones-y.mp4", youtubeId: "itvKYjCRZK0" },
    pasos: [
      "Túmbate boca abajo en un banco inclinado a 45° con una mancuerna ligera en cada mano.",
      "Con los brazos extendidos y pulgares hacia arriba, eleva los brazos en diagonal formando una «Y».",
      "Eleva solo hasta la altura del cuerpo, sintiendo el trapecio inferior.",
      "Baja lento y repite sin encoger los hombros."
    ],
    claveTecnica: "Usa poco peso (1–3 kg); si notas tensión en el cuello, reduce la altura de elevación."
  },
  {
    id: "gym-pajaros-banco",
    categoria: "fortalecimiento",
    subcategoria: "gimnasio",
    titulo: "Pájaros con mancuernas en banco inclinado",
    musculosPrincipales: ["Deltoides posterior", "Romboides", "Trapecio medio"],
    musculosSecundarios: [],
    dosificacion: { series: "3 series", repeticiones: "12–15 reps", descanso: "60 s", tempo: "2-1-3", tiempoEstimadoMin: 4, rpe: "6–7/10" },
    media: { imagenLocal: "assets/img/gym-pajaros-banco.jpeg", gifLocal: null, videoMp4: "assets/videos/gym-pajaros-banco.mp4", youtubeId: "OpHqGI6A1bY" },
    pasos: [
      "Túmbate boca abajo en un banco inclinado con una mancuerna ligera en cada mano.",
      "Con los codos ligeramente flexionados, abre los brazos en cruz.",
      "Aprieta la zona entre las escápulas arriba, sin encoger los hombros.",
      "Baja lento y mantén el cuello relajado."
    ],
    claveTecnica: "Imagina separar las manos hacia fuera, no subirlas hacia el techo; evita cargar peso."
  },
  {
    id: "gym-rotacion-externa",
    categoria: "fortalecimiento",
    subcategoria: "gimnasio",
    titulo: "Rotación externa de hombro en polea",
    musculosPrincipales: ["Manguito rotador"],
    musculosSecundarios: ["Romboides"],
    dosificacion: { series: "2–3 series", repeticiones: "12–15 reps / lado", descanso: "45 s", tempo: "2-1-3", tiempoEstimadoMin: 4, rpe: "6–7/10" },
    media: { imagenLocal: "assets/img/gym-rotacion-externa.jpeg", gifLocal: null, videoMp4: "assets/videos/gym-rotacion-externa.mp4", youtubeId: "DplyMccjRrE" },
    pasos: [
      "Coloca la polea a la altura del codo y sujeta la cuerda con la mano del lado que trabaja.",
      "Pega el codo al costado y flexiónalo a 90°.",
      "Rota el antebrazo hacia fuera alejando la mano del cuerpo.",
      "Vuelve lento y cambia de lado."
    ],
    claveTecnica: "Mantén el codo pegado al cuerpo; no eleves el hombro."
  },

  /* ===== FORTALECIMIENTO — CASA (BANDA) ===== */
  {
    id: "home-face-pull-banda",
    categoria: "fortalecimiento",
    subcategoria: "casa",
    titulo: "Face Pull con banda elástica",
    musculosPrincipales: ["Trapecio medio", "Trapecio inferior", "Romboides"],
    musculosSecundarios: ["Deltoides posterior", "Manguito rotador"],
    dosificacion: { series: "3 series", repeticiones: "12–15 reps", descanso: "60 s", tempo: "2-1-3", tiempoEstimadoMin: 4, rpe: "6–7/10" },
    media: { imagenLocal: "assets/img/home-face-pull-banda.jpeg", gifLocal: null, videoMp4: "assets/videos/home-face-pull-banda.mp4", youtubeId: "eaYzkCwtoIY" },
    pasos: [
      "Ancla la banda a la altura de tu frente o ligeramente por encima.",
      "Agarra los extremos con agarre neutro (pulgares hacia ti) y da pasos atrás hasta tensar.",
      "Tira hacia tu frente separando las manos y rotando los antebrazos atrás.",
      "Pausa 1 segundo juntando escápulas y regresa lento."
    ],
    claveTecnica: "Igual que en polea: codos altos y manos más atrás que los codos."
  },
  {
    id: "home-remo-banda",
    categoria: "fortalecimiento",
    subcategoria: "casa",
    titulo: "Remo horizontal con banda elástica",
    musculosPrincipales: ["Romboides", "Trapecio medio"],
    musculosSecundarios: ["Deltoides posterior"],
    dosificacion: { series: "3 series", repeticiones: "10–15 reps", descanso: "60–90 s", tempo: "2-1-3", tiempoEstimadoMin: 4, rpe: "6–7/10" },
    media: { imagenLocal: "assets/img/home-remo-banda.jpeg", gifLocal: "assets/gif/home-remo-banda.gif", videoMp4: "assets/videos/home-remo-banda.mp4", youtubeId: "oGvrU-KSx6s" },
    pasos: [
      "Sujeta la banda con los pies o anclada a la altura del pecho, agarre neutro.",
      "Con el pecho erguido, tira de la banda hacia el abdomen.",
      "Junta las escápulas al final sin encoger los hombros.",
      "Regresa lento controlando la tensión."
    ],
    claveTecnica: "Mantén la espalda recta y el movimiento desde la escápula, no desde los brazos."
  },
  {
    id: "home-elevaciones-y-banda",
    categoria: "fortalecimiento",
    subcategoria: "casa",
    titulo: "Elevaciones en «Y» con banda elástica",
    musculosPrincipales: ["Trapecio inferior", "Romboides"],
    musculosSecundarios: ["Deltoides posterior"],
    dosificacion: { series: "3 series", repeticiones: "10–12 reps", descanso: "60 s", tempo: "2-1-3", tiempoEstimadoMin: 4, rpe: "6–7/10" },
    /* YouTube ID pendiente de localizar */
    media: { imagenLocal: "assets/img/home-elevaciones-y-banda.jpeg", gifLocal: "assets/gif/home-elevaciones-y-banda.gif", videoMp4: "assets/videos/home-elevaciones-y-banda.mp4", youtubeId: null },
    pasos: [
      "Pisa la banda con ambos pies y sujeta un extremo con cada mano.",
      "Con los brazos extendidos y pulgares hacia arriba, eleva los brazos en diagonal formando una «Y».",
      "Sube hasta la altura del cuerpo sintiendo el trapecio inferior.",
      "Baja lento sin encoger los hombros."
    ],
    claveTecnica: "Poca resistencia; el objetivo es activar el trapecio inferior, no levantar los brazos con el cuello."
  },
  {
    id: "home-rotacion-banda",
    categoria: "fortalecimiento",
    subcategoria: "casa",
    titulo: "Rotación externa de hombro con banda",
    musculosPrincipales: ["Manguito rotador"],
    musculosSecundarios: ["Romboides"],
    dosificacion: { series: "2–3 series", repeticiones: "12–15 reps / lado", descanso: "45 s", tempo: "2-1-3", tiempoEstimadoMin: 4, rpe: "6–7/10" },
    media: { imagenLocal: "assets/img/home-rotacion-banda.jpeg", gifLocal: "assets/gif/home-rotacion-banda.gif", videoMp4: "assets/videos/home-rotacion-banda.mp4", youtubeId: "NVMGbS69CVo" },
    pasos: [
      "Sujeta la banda con una mano y pégala al costado con el codo flexionado a 90°.",
      "Rota el antebrazo hacia fuera alejando la mano del cuerpo.",
      "Vuelve lento y cambia de lado.",
      "Mantén el codo pegado al cuerpo en todo momento."
    ],
    claveTecnica: "No dejes que el hombro suba ni que la banda tire de tu cuerpo."
  },

  /* ===== MOVILIDAD TORÁCICA ===== */
  {
    id: "mov-rotacion-cuadrupedia",
    categoria: "movilidad",
    subcategoria: null,
    titulo: "Rotación torácica en cuadrupedia (mano tras nuca)",
    musculosPrincipales: ["Columna torácica"],
    musculosSecundarios: ["Oblicuos / intercostales"],
    dosificacion: { series: "2 series", repeticiones: "6–8 reps / lado", descanso: null, tempo: "Lento y controlado", tiempoEstimadoMin: 1.5, rpe: null },
    media: { imagenLocal: "assets/img/mov-rotacion-cuadrupedia.jpeg", gifLocal: "assets/gif/mov-rotacion-cuadrupedia.gif", videoMp4: "assets/videos/mov-rotacion-cuadrupedia.mp4", youtubeId: "iWxGRsCGURM" },
    pasos: [
      "Colócate en cuadrupedia con manos bajo hombros y rodillas bajo caderas.",
      "Lleva una mano detrás de la nuca.",
      "Rota el tronco abriendo el codo hacia el techo, siguiendo con la mirada.",
      "Vuelve a la posición inicial y repite; luego cambia de lado."
    ],
    claveTecnica: "Rota desde la columna dorsal, no desde la zona lumbar ni el cuello."
  },
  {
    id: "mov-extension-roller",
    categoria: "movilidad",
    subcategoria: null,
    titulo: "Extensión torácica sobre rodillo de espuma (foam roller)",
    musculosPrincipales: ["Columna torácica", "Pectoral"],
    musculosSecundarios: [],
    dosificacion: { series: "2 series", repeticiones: "5–8 extensiones", descanso: null, tempo: "Lento y controlado", tiempoEstimadoMin: 1.5, rpe: null },
    media: { imagenLocal: "assets/img/mov-extension-roller.jpeg", gifLocal: null, videoMp4: "assets/videos/mov-extension-roller.mp4", youtubeId: "_S0npbwGk44" },
    pasos: [
      "Túmbate boca arriba con el rodillo bajo la zona dorsal (no en la lumbar).",
      "Sujeta la nuca con las manos y deja caer ligeramente la cabeza.",
      "Extiende el tronco sobre el rodillo con suavidad, abriendo el pecho.",
      "Vuelve a la posición inicial y repite controlando."
    ],
    claveTecnica: "No dejes caer la cabeza bruscamente ni fuerces la zona lumbar."
  },
  {
    id: "mov-open-book",
    categoria: "movilidad",
    subcategoria: null,
    titulo: "Apertura lateral tipo «libro abierto» (open book)",
    musculosPrincipales: ["Columna torácica", "Pectoral"],
    musculosSecundarios: ["Oblicuos / intercostales"],
    dosificacion: { series: "5–6 reps", repeticiones: "pausa 2–3 s / lado", descanso: null, tempo: "Lento y controlado", tiempoEstimadoMin: 1.5, rpe: null },
    media: { imagenLocal: "assets/img/mov-open-book.jpg", gifLocal: null, videoMp4: "assets/videos/mov-open-book.mp4", youtubeId: "2et2ZXUk6co" },
    pasos: [
      "Túmbate de lado con caderas y rodillas flexionadas y los brazos extendidos al frente.",
      "Abre el brazo superior hacia el lado contrario como si pasaras una página de un libro.",
      "Deja caer suavemente la mano hacia el suelo siguiendo con la mirada.",
      "Mantén 2–3 segundos y vuelve lento; cambia de lado."
    ],
    claveTecnica: "Mantén las rodillas juntas para aislar la rotación en la columna torácica."
  },
  {
    id: "mov-estiramiento-pectoral",
    categoria: "movilidad",
    subcategoria: null,
    titulo: "Estiramiento suave de pectoral en marco de puerta",
    musculosPrincipales: ["Pectoral"],
    musculosSecundarios: [],
    dosificacion: { series: "2–3 series", repeticiones: "20–30 s / lado", descanso: null, tempo: "Sostenido 20–30 s", tiempoEstimadoMin: 1.5, rpe: null },
    media: { imagenLocal: "assets/img/mov-estiramiento-pectoral.jpeg", gifLocal: null, videoMp4: "assets/videos/mov-estiramiento-pectoral.mp4", youtubeId: "MBas_3lnVuE" },
    pasos: [
      "Colócate en un marco de puerta con el antebrazo apoyado a 90°.",
      "Da un paso adelante con la pierna del mismo lado.",
      "Inclina suavemente el cuerpo hacia delante hasta sentir tensión en el pecho.",
      "Mantén 20–30 segundos y cambia de lado."
    ],
    claveTecnica: "No fuerces; la tensión debe sentirse en el pecho, no en el hombro."
  },

  /* ===== ESTIRAMIENTOS Y DESCARGA ===== */
  {
    id: "stretch-trapecio-sup",
    categoria: "estiramiento",
    subcategoria: null,
    titulo: "Inclinación lateral cervical en sedestación",
    musculosPrincipales: ["Trapecio superior"],
    musculosSecundarios: [],
    dosificacion: { series: "2–3 reps", repeticiones: "20–30 s / lado", descanso: null, tempo: "Sostenido 20–30 s", tiempoEstimadoMin: 2, rpe: null },
    media: { imagenLocal: "assets/img/stretch-trapecio-sup.jpeg", gifLocal: null, videoMp4: "assets/videos/stretch-trapecio-sup.mp4", youtubeId: "YrCHMstcp3s" },
    pasos: [
      "Siéntate con la espalda recta y los hombros relajados.",
      "Lleva la oreja hacia el hombro de un lado con suavidad.",
      "Mantén 20–30 segundos respirando lento.",
      "Vuelve al centro y cambia de lado."
    ],
    claveTecnica: "No tires con la mano bruscamente ni busques dolor punzante."
  },
  {
    id: "stretch-trapecio-post",
    categoria: "estiramiento",
    subcategoria: null,
    titulo: "Flexión y rotación hacia la axila",
    musculosPrincipales: ["Trapecio superior", "Elevador de la escápula"],
    musculosSecundarios: [],
    dosificacion: { series: "2–3 reps", repeticiones: "20–30 s / lado", descanso: null, tempo: "Sostenido 20–30 s", tiempoEstimadoMin: 2, rpe: null },
    media: { imagenLocal: "assets/img/stretch-trapecio-post.jpeg", gifLocal: null, videoMp4: "assets/videos/stretch-trapecio-post.mp4", youtubeId: "iA_8q5PWAp0" },
    pasos: [
      "Siéntate con la espalda recta y lleva la barbilla hacia el pecho.",
      "Rota ligeramente la cabeza hacia una axila.",
      "Acompaña con la mano suavemente para aumentar la tensión.",
      "Mantén 20–30 segundos y cambia de lado."
    ],
    claveTecnica: "Movimiento suave; evita el pellizco cervical."
  },
  {
    id: "stretch-romboides",
    categoria: "estiramiento",
    subcategoria: null,
    titulo: "Abrazo / manos entrelazadas al frente",
    musculosPrincipales: ["Romboides", "Trapecio medio"],
    musculosSecundarios: [],
    dosificacion: { series: "2–3 reps", repeticiones: "20–30 s", descanso: null, tempo: "Sostenido 20–30 s", tiempoEstimadoMin: 1.5, rpe: null },
    media: { imagenLocal: "assets/img/stretch-romboides.jpeg", gifLocal: null, videoMp4: "assets/videos/stretch-romboides.mp4", youtubeId: "lRz0MF-s3Tw" },
    pasos: [
      "De pie o sentado, extiende los brazos al frente.",
      "Entrelaza las manos y separa suavemente las escápulas.",
      "Mantén 20–30 segundos respirando lento.",
      "Relaja y repite."
    ],
    claveTecnica: "Siente la apertura entre las escápulas, no la tensión en el cuello."
  },
  {
    id: "stretch-enhebrar-aguja",
    categoria: "estiramiento",
    subcategoria: null,
    titulo: "Enhebrar la aguja en cuadrupedia",
    musculosPrincipales: ["Romboides"],
    musculosSecundarios: [],
    dosificacion: { series: "2 reps", repeticiones: "20–30 s / lado", descanso: null, tempo: "Sostenido 20–30 s", tiempoEstimadoMin: 1.5, rpe: null },
    media: { imagenLocal: "assets/img/stretch-enhebrar-aguja.jpg", gifLocal: null, videoMp4: "assets/videos/stretch-enhebrar-aguja.mp4", youtubeId: "lzfQ4Tb4a6w" },
    pasos: [
      "Colócate en cuadrupedia con manos bajo hombros.",
      "Pasa un brazo por debajo del pecho hacia el lado contrario.",
      "Deja caer el hombro y la cabeza hacia el suelo suavemente.",
      "Mantén 20–30 segundos y cambia de lado."
    ],
    claveTecnica: "No fuerces el hombro; busca una tensión suave en la zona interescapular."
  },
  {
    id: "stretch-descarga-foam-roller",
    categoria: "estiramiento",
    subcategoria: null,
    titulo: "Descarga en foam roller longitudinal (extra opcional)",
    musculosPrincipales: ["Pectoral", "Romboides", "Trapecio medio", "Trapecio superior"],
    musculosSecundarios: [],
    dosificacion: { series: "8–10", repeticiones: "respiraciones", descanso: null, tempo: "Respiración diafragmática", tiempoEstimadoMin: 2, rpe: null },
    media: { imagenLocal: "assets/img/stretch-descarga-foam-roller.jpg", gifLocal: null, videoMp4: "assets/videos/stretch-descarga-foam-roller.mp4", youtubeId: null },
    pasos: [
      "Túmbate boca arriba con el rodillo en vertical a lo largo de la columna.",
      "Deja caer los brazos a los lados y las rodillas flexionadas.",
      "Respira diafragmáticamente 8–10 veces, dejando que el pecho se abra.",
      "Permanece relajado sin forzar."
    ],
    claveTecnica: "Solo relajación y respiración; sin dolor ni rebotes."
  }
];
