// Mapa do site para o Google. Página nova em src/pages entra sozinha.
import type { APIRoute } from 'astro';

const paginas = Object.keys(import.meta.glob('./**/index.astro')).map((p) => p.replace(/^\.\//, '/').replace(/index\.astro$/, ''));

export const GET: APIRoute = ({ site }) => {
  const itens = paginas.map((p) => `  <url><loc>${new URL(p, site).href}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${itens}\n</urlset>\n`, { headers: { 'Content-Type': 'application/xml' } });
};
