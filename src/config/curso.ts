/**
 * Fuente única del curso "Vendes o te Venden" (vendedores a comisión).
 * URL, precio y garantía se cambian SOLO aquí. Excepción: la respuesta del
 * FAQ de la home vive en src/content/faq.json (id "home-vendedor-comision")
 * y repite precio y días en texto plano; actualízala si cambian.
 */
export const CURSO = {
  nombre: 'Vendes o te Venden',
  urlBase: 'https://ventas.jorgesergio.com/vendes-te-venden-ventas',
  precioUSD: 19,
  garantiaDias: 7,
} as const;

/** Precio con formato de los textos del sitio: "US$19". */
export const CURSO_PRECIO = `US$${CURSO.precioUSD}`;

/** Ancla de la sección de vendedores en la home (menú y link del hero). */
export const CURSO_SECCION_HREF = '/#vendedores';

/** Link al curso con los UTMs de la campaña. `ubicacion` va en utm_content. */
export function cursoUrl(ubicacion: string): string {
  const utm = new URLSearchParams({
    utm_source: 'jorgesergio.com',
    utm_medium: 'referral',
    utm_campaign: 'vendes-o-te-venden',
    utm_content: ubicacion,
  });
  return `${CURSO.urlBase}?${utm}`;
}
