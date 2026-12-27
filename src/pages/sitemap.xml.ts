import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';

export const GET: APIRoute = async () => {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  const paths = [
    '/',
    '/blog/',
    '/politika-obrabotki-personalnyh-dannyh/',
    '/soglasie-na-obrabotku-personalnyh-dannyh/',
    ...posts.map((post) => `/blog/${post.id.split('/').map(encodeURIComponent).join('/')}/`),
  ];

  const urls = paths.map((path) => {
    const url = new URL(path, import.meta.env.SITE).href.replace(/&/g, '&amp;');
    return `  <url><loc>${url}</loc></url>`;
  });

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
