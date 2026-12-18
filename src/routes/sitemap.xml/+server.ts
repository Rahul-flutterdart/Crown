import { COMPANY } from '$lib/data/company';
import { BLOG_POSTS } from '$lib/data/insights';
import { getActiveProducts } from '$lib/data/products';
import type { RequestHandler } from './$types';

export const prerender = true;

export const GET: RequestHandler = async () => {
	const staticPages = [
		'',
		'/about',
		'/products',
		'/quality',
		'/processing-packaging',
		'/export-markets',
		'/logistics',
		'/sustainability',
		'/insights',
		'/contact',
		'/request-a-quote',
		'/privacy-policy',
		'/terms'
	];

	const productPages = getActiveProducts().map((p) => `/products/${p.slug}`);
	const insightPages = BLOG_POSTS.map((p) => `/insights/${p.slug}`);
	const allPaths = [...staticPages, ...productPages, ...insightPages];

	const urls = allPaths
		.map(
			(path) => `  <url>
    <loc>${COMPANY.domain}${path}</loc>
    <changefreq>${path === '' || path.startsWith('/products') ? 'weekly' : 'monthly'}</changefreq>
    <priority>${path === '' ? '1.0' : path === '/request-a-quote' || path.startsWith('/products') ? '0.9' : '0.7'}</priority>
  </url>`
		)
		.join('\n');

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

	return new Response(xml, {
		headers: {
			'Content-Type': 'application/xml'
		}
	});
};
