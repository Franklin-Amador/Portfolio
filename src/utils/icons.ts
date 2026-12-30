// Iconos resueltos en compilación. Solo para código de servidor:
// importarlo desde el cliente metería las colecciones enteras en el bundle.
// Cada icono se dibuja con <use>; los <symbol> se añaden una vez por página (src/middleware.ts).
import carbon from '@iconify-json/carbon/icons.json';
import fluent from '@iconify-json/fluent/icons.json';
import logos from '@iconify-json/logos/icons.json';
import lucide from '@iconify-json/lucide/icons.json';
import mdi from '@iconify-json/mdi/icons.json';
import octicon from '@iconify-json/octicon/icons.json';
import ri from '@iconify-json/ri/icons.json';
import simpleIcons from '@iconify-json/simple-icons/icons.json';
import skillIcons from '@iconify-json/skill-icons/icons.json';

interface IconEntry {
	body: string;
	width?: number;
	height?: number;
}

interface IconSet {
	width?: number;
	height?: number;
	icons: Record<string, IconEntry>;
	aliases?: Record<string, { parent: string }>;
}

export interface IconData {
	symbolId: string;
	viewBox: string;
	ratio: number;
}

const sets = {
	carbon,
	fluent,
	logos,
	lucide,
	mdi,
	octicon,
	ri,
	'simple-icons': simpleIcons,
	'skill-icons': skillIcons,
} as unknown as Record<string, IconSet>;

const symbols = new Map<string, string>();

export function getIcon(name: string): IconData {
	const [prefix, id] = name.split(':');
	const set = sets[prefix];
	const icon = set?.icons[id] ?? set?.icons[set.aliases?.[id]?.parent ?? ''];
	if (!icon) throw new Error(`Icono no encontrado: ${name}`);

	const width = icon.width ?? set.width ?? 16;
	const height = icon.height ?? set.height ?? 16;
	const symbolId = `i-${prefix}-${id}`;

	// Los degradados usan id: se prefijan por icono para que no choquen
	const body = icon.body
		.replace(/\bid="([^"]+)"/g, `id="${symbolId}-$1"`)
		.replace(/url\(#([^)]+)\)/g, `url(#${symbolId}-$1)`)
		.replace(/href="#([^"]+)"/g, `href="#${symbolId}-$1"`);
	symbols.set(symbolId, `<symbol id="${symbolId}">${body}</symbol>`);

	return { symbolId, viewBox: `0 0 ${width} ${height}`, ratio: width / height };
}

// Sprite con solo los iconos que la página referencia
export function buildSprite(html: string): string {
	const used = new Set(Array.from(html.matchAll(/<use href="#(i-[^"]+)"/g), (m) => m[1]));
	if (used.size === 0) return '';
	const content = Array.from(used, (id) => symbols.get(id) ?? '').join('');
	// Oculto sin display:none, que rompería los degradados
	return `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden">${content}</svg>`;
}
