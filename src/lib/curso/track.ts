// Eventos del curso "Vendes o te Venden". No hay analítica instalada: los
// eventos se encolan en window.dataLayer (GTM/GA4 los consumirá cuando se
// instale) y además se emiten como CustomEvent, igual que el Simulador PPR.
export type CursoEvento = 'quiz_start' | 'quiz_complete' | 'curso_click';

export function track(event: CursoEvento, data: Record<string, unknown> = {}): void {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...data });
  window.dispatchEvent(new CustomEvent(event, { detail: data }));
}
