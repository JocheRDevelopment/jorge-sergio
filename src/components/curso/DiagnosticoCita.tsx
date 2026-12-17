import { useEffect, useRef, useState } from 'react';
import { PREGUNTAS, RESULTADOS, calcularCausa } from '../../lib/curso/diagnostico';
import { track } from '../../lib/curso/track';
import { CURSO, CURSO_PRECIO, cursoUrl } from '../../config/curso';

// Mini-diagnóstico "¿Dónde se te cayó tu última cita?". Una pregunta a la
// vez, sin formularios ni datos personales; nada se guarda. Los clics al
// curso los registra el listener global de [data-curso-ubicacion]
// (BaseLayout), así que aquí solo se emiten quiz_start y quiz_complete.
export default function DiagnosticoCita() {
  const [respuestas, setRespuestas] = useState<number[]>([]);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const interactuo = useRef(false);

  const total = PREGUNTAS.length;
  const paso = respuestas.length;
  const terminado = paso >= total;
  const causa = terminado ? calcularCausa(respuestas) : null;
  const resultado = causa ? RESULTADOS[causa] : null;

  // Tras cada respuesta, el foco pasa al título de la nueva pregunta o del
  // resultado (no en la carga inicial, para no mover la página).
  useEffect(() => {
    if (interactuo.current) headingRef.current?.focus();
  }, [paso]);

  function responder(opcion: number) {
    interactuo.current = true;
    if (paso === 0) track('quiz_start');
    const nuevas = [...respuestas, opcion];
    setRespuestas(nuevas);
    if (nuevas.length === total) {
      track('quiz_complete', { resultado: RESULTADOS[calcularCausa(nuevas)].slug });
    }
  }

  function reiniciar() {
    interactuo.current = true;
    setRespuestas([]);
  }

  const pregunta = PREGUNTAS[paso];
  const progreso = terminado ? total : paso;

  return (
    <div className="rounded-[4px] border border-line-200 border-t-4 border-t-gold-500 bg-bone-50 p-6 md:p-10">
      <div className="mb-6 flex items-center justify-between gap-4 text-[13px] font-semibold text-slate-600">
        <span>{terminado ? 'Tu diagnóstico' : `Pregunta ${paso + 1} de ${total}`}</span>
        <span className="uppercase tracking-[1.2px] text-gold-500">Diagnóstico gratis</span>
      </div>
      <div
        role="progressbar"
        aria-label="Avance del diagnóstico"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={progreso}
        className="mb-8 h-1.5 overflow-hidden rounded-full bg-line-200"
      >
        <div
          className="h-full rounded-full bg-gold-500 transition-[width] duration-300"
          style={{ width: `${(progreso / total) * 100}%` }}
        />
      </div>

      {!terminado && pregunta && (
          <div role="group" aria-labelledby="diagnostico-pregunta">
            <h4
              id="diagnostico-pregunta"
              ref={headingRef}
              tabIndex={-1}
              className="mb-6 font-serif text-[21px] font-semibold leading-[1.35] text-navy-800 outline-none md:text-[24px]"
            >
              {pregunta.texto}
            </h4>
            <div className="flex flex-col gap-3">
              {pregunta.opciones.map((o, i) => (
                <button
                  key={`${paso}-${i}`}
                  type="button"
                  onClick={() => responder(i)}
                  className="flex min-h-[56px] w-full items-center gap-3 rounded-[3px] border-[1.5px] border-line-300 bg-white px-5 py-3.5 text-left text-[15.5px] font-medium leading-[1.45] text-ink-900 transition-colors duration-150 hover:border-gold-500 hover:bg-gold-100"
                >
                  <span
                    aria-hidden="true"
                    className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-gold-500 text-[13px] font-bold text-gold-500"
                  >
                    {String.fromCharCode(65 + i)}
                  </span>
                  {o.texto}
                </button>
              ))}
            </div>
          </div>
      )}

      <div aria-live="polite">
        {resultado && (
          <div>
            <p className="mb-2 text-[13px] font-bold uppercase tracking-[1.2px] text-gold-500">{resultado.nombre}</p>
            <h4
              ref={headingRef}
              tabIndex={-1}
              className="mb-6 font-serif text-[24px] font-semibold leading-[1.3] text-navy-800 outline-none md:text-[28px]"
            >
              {resultado.titulo}
            </h4>
            <div className="mb-6 rounded-[4px] border-l-4 border-gold-500 bg-white px-5 py-4">
              <p className="mb-1.5 text-[13px] font-bold uppercase tracking-[1px] text-navy-800">
                Ajuste para tu próxima cita
              </p>
              <p className="text-[15.5px] leading-[1.7] text-ink-900">{resultado.ajuste}</p>
            </div>
            <p className="mb-7 text-[15px] leading-[1.7] text-ink-800">
              Esto que acabas de hacer es el Paso 1 del método: el diagnóstico. En el curso {CURSO.nombre} tienes los
              otros 5: las respuestas exactas a “está caro” y “déjame consultarlo”, cómo cerrar con fecha o descarte
              claro, el guion de la conversación incómoda y una bitácora para medir tus 30 días en campo.
            </p>
            <a
              href={cursoUrl(`quiz-${resultado.slug}`)}
              data-curso-ubicacion={`quiz-${resultado.slug}`}
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-[3px] bg-gold-500 px-7 py-[17px] text-[15px] font-semibold text-navy-900 transition-colors duration-150 hover:bg-gold-300 hover:text-navy-900 sm:w-auto"
            >
              Quiero los otros 5 pasos &rarr;
            </a>
            <p className="mt-3 text-[13px] leading-[1.6] text-ink-700">
              {CURSO_PRECIO} pago único · Si en {CURSO.garantiaDias} días no ves dónde se te cae el negocio, te
              devolvemos todo.
            </p>
            <button
              type="button"
              onClick={reiniciar}
              className="mt-5 min-h-[44px] text-[14px] font-semibold text-slate-600 underline underline-offset-2 hover:text-navy-800"
            >
              Volver a hacer el diagnóstico
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
