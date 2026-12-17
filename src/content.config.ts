import { defineCollection, z } from 'astro:content';
import { glob, file } from 'astro/loaders';

const testimonials = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/testimonials' }),
  schema: z.object({
    quote: z.string(),
    name: z.string(),
    role: z.string(),
    pillar: z.enum(['cmv', 'ppr', 'general']),
    // Placeholders del mock del cliente hasta tener autorización real por
    // escrito — ver checklist de pre-lanzamiento. No publicar en false sin
    // consentimiento verificado.
    isPlaceholder: z.boolean().default(true),
  }),
});

const faq = defineCollection({
  loader: file('./src/content/faq.json'),
  schema: z.object({
    id: z.string(),
    page: z.enum(['home', 'cmv', 'ppr', 'simulador']),
    question: z.string(),
    answer: z.string(),
    // utm_content: si existe, debajo de la respuesta se muestra un link al
    // curso "Vendes o te Venden" (src/config/curso.ts). No entra al JSON-LD.
    cursoUtm: z.string().optional(),
  }),
});

// Blog. `_plantilla.md` entra a la colección (así su frontmatter también se
// valida contra el schema), pero getPublishedPosts() descarta cualquier
// archivo que empiece con "_", así que nunca genera página.
const blog = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      // <title>/og:title cuando difiere del H1 (`title`). Opcional.
      seoTitle: z.string().max(60).optional(),
      description: z.string().max(160),
      // Resumen de la tarjeta en /blog/ y en el pilar. Si falta, se usa `description`.
      summary: z.string().optional(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      pillar: z.enum(['retiro', 'finanzas', 'ventas', 'coaching']),
      keyword: z.string(),
      cta: z.enum(['patrimonial', 'comercial']),
      // Reemplaza el subtítulo estándar de la banda de CTA final.
      ctaSubhead: z.string().optional(),
      // Nota breve debajo del botón de la banda final. Tanto ctaSubhead como
      // ctaNote aceptan enlaces inline con sintaxis Markdown: [texto](url).
      ctaNote: z.string().optional(),
      // JSON-LD: temas del artículo (BlogPosting.about) y del autor (Person.knowsAbout).
      about: z.array(z.string()).optional(),
      knowsAbout: z.array(z.string()).optional(),
      heroImage: image().optional(),
      heroImageAlt: z.string().optional(),
      faqs: z.array(z.object({ question: z.string(), answer: z.string() })).optional(),
    }),
});

export const collections = { testimonials, faq, blog };
