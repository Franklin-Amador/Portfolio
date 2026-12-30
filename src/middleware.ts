import { defineMiddleware } from 'astro:middleware';
import { buildSprite } from './utils/icons';

// Añade al final del <body> los <symbol> de los iconos usados en la página
export const onRequest = defineMiddleware(async (_context, next) => {
	const response = await next();
	if (!response.headers.get('content-type')?.includes('text/html')) return response;

	const html = await response.text();
	const sprite = buildSprite(html);
	return new Response(sprite ? html.replace('</body>', () => `${sprite}</body>`) : html, {
		status: response.status,
		headers: response.headers,
	});
});
