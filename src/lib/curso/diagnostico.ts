// Mini-diagnóstico "¿Dónde se te cayó tu última cita?" (Paso 1 del curso
// Vendes o te Venden). Todo del lado del cliente: no se guarda nada.

/** P = precio, E = evasiva, S = seguimiento. */
export type Causa = 'P' | 'E' | 'S';

export interface Opcion {
  texto: string;
  /** Causa que suma 1 punto; null = no suma. */
  causa: Causa | null;
}

export interface Pregunta {
  texto: string;
  opciones: Opcion[];
}

export const PREGUNTAS: Pregunta[] = [
  {
    texto: 'Piensa en tu última cita que no cerró. ¿Qué fue lo último que te dijo el prospecto?',
    opciones: [
      { texto: '“Está caro” / “Lo vi más barato en otro lado”', causa: 'P' },
      { texto: '“Mándame la información” / “Déjame consultarlo”', causa: 'E' },
      { texto: '“Yo te aviso” / “Lo platicamos después”', causa: 'S' },
    ],
  },
  {
    texto: '¿Qué hiciste justo después?',
    opciones: [
      { texto: 'Ofrecí un descuento o una opción más barata', causa: 'P' },
      { texto: 'Le mandé la información por WhatsApp o por correo', causa: 'E' },
      { texto: 'Quedé en buscarlo después, sin fecha exacta', causa: 'S' },
    ],
  },
  {
    texto: '¿Saliste de esa cita con una fecha concreta para decidir?',
    opciones: [
      { texto: 'Sí, con fecha', causa: null },
      { texto: 'No, quedó abierto', causa: 'S' },
      { texto: 'Ni siquiera llegamos a hablar de fechas', causa: 'E' },
    ],
  },
];

export interface Resultado {
  /** Valor de `resultado` en analítica y sufijo de utm_content (quiz-{slug}). */
  slug: 'precio' | 'evasiva' | 'seguimiento';
  nombre: string;
  titulo: string;
  ajuste: string;
}

export const RESULTADOS: Record<Causa, Resultado> = {
  P: {
    slug: 'precio',
    nombre: 'Precio',
    titulo: 'Se te cayó en el precio.',
    ajuste:
      'No bajes el precio ni mandes nada todavía. Pregúntale contra qué lo está comparando. Casi siempre compara cosas que no cubren lo mismo, y ahí recuperas la conversación.',
  },
  E: {
    slug: 'evasiva',
    nombre: 'Evasiva',
    titulo: 'Se te cayó en la evasiva.',
    ajuste:
      '“Mándame la información” casi nunca es interés: es una salida amable. Antes de mandar algo, pregunta qué necesita ver para decidir y agenda revisarlo juntos, con fecha.',
  },
  S: {
    slug: 'seguimiento',
    nombre: 'Seguimiento',
    titulo: 'Se te cayó en el seguimiento.',
    ajuste:
      'Nunca salgas sin fecha. Cada cita termina en un acuerdo con fecha de decisión o en un “no” claro. Un “yo te aviso” vale cero.',
  },
};

/** Desempate: seguimiento > evasiva > precio. */
const PRIORIDAD: Causa[] = ['S', 'E', 'P'];

/**
 * Causa con más puntos. `respuestas[i]` es el índice de la opción elegida en
 * PREGUNTAS[i]. En empate gana la de mayor prioridad (S > E > P).
 */
export function calcularCausa(respuestas: number[]): Causa {
  const puntos: Record<Causa, number> = { P: 0, E: 0, S: 0 };
  respuestas.forEach((opcion, i) => {
    const causa = PREGUNTAS[i]?.opciones[opcion]?.causa;
    if (causa) puntos[causa] += 1;
  });
  return PRIORIDAD.reduce((mejor, c) => (puntos[c] > puntos[mejor] ? c : mejor));
}
