import type { RequestHandler } from './$types';
import { SITE_URL } from '$lib/data/portfolio';

export const prerender = true;

const URLS = [
	{ loc: `${SITE_URL}/`, changefreq: 'weekly', priority: '1.0' },
	{ loc: `${SITE_URL}/llms.txt`, changefreq: 'weekly', priority: '0.8' },
	{ loc: `${SITE_URL}/llms-full.txt`, changefreq: 'weekly', priority: '0.8' },
	{ loc: `${SITE_URL}/resume.json`, changefreq: 'weekly', priority: '0.8' }
];

export const GET: RequestHandler = () => {
	const xml = [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
		...URLS.map(
			(u) =>
				`  <url>\n    <loc>${u.loc}</loc>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`
		),
		'</urlset>'
	].join('\n');

	return new Response(xml, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8',
			'Cache-Control': 'public, max-age=3600'
		}
	});
};
