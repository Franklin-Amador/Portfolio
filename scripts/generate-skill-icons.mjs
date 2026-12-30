// Rasteriza los iconos de habilidades a WebP: el navegador tarda en interpretar
// los SVG originales y bloquea un fotograma. Solo importa el alfa (es una máscara).
// Uso: node scripts/generate-skill-icons.mjs
import { mkdir, readFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const SIZE = 210; // 70px CSS a 3x

const NAMES = [
	'javascript', 'typescript', 'python', 'golang', 'react', 'Astro', 'nodejs',
	'html', 'css', 'tailwind', 'bootstrap', 'sass', 'mysql', 'mongodb', 'docker',
	'rust', 'kotlin', 'graphql', 'jupyter', 'terraform',
];

const source = new URL('../public/assets/', import.meta.url);
const output = new URL('../src/assets/skills/', import.meta.url);

// Fija el tamaño de la raíz para que librsvg dibuje el vector directamente a SIZE
function resizeRoot(svg) {
	return svg.replace(/<svg\b[^>]*>/, (tag) => {
		const attr = (name) => parseFloat(tag.match(new RegExp(`\\s${name}="([^"]+)"`))?.[1]);
		let root = tag.replace(/\s(width|height)="[^"]*"/g, '');
		if (!root.includes('viewBox')) {
			root = root.replace('<svg', `<svg viewBox="0 0 ${attr('width')} ${attr('height')}"`);
		}
		// Sin preserveAspectRatio, los no cuadrados quedan centrados, como en la máscara SVG
		return root.replace('<svg', `<svg width="${SIZE}" height="${SIZE}"`);
	});
}

await mkdir(output, { recursive: true });
let total = 0;

for (const name of NAMES) {
	const svg = resizeRoot(await readFile(new URL(`${name}.svg`, source), 'utf8'));
	const alpha = await sharp(Buffer.from(svg), { density: 72 })
		.ensureAlpha()
		.extractChannel(3)
		.raw()
		.toBuffer();
	const file = fileURLToPath(new URL(`${name}.webp`, output));
	await sharp({ create: { width: SIZE, height: SIZE, channels: 3, background: '#000' } })
		.joinChannel(alpha, { raw: { width: SIZE, height: SIZE, channels: 1 } })
		.webp({ lossless: true, effort: 6 })
		.toFile(file);
	total += (await stat(file)).size;
}

console.log(`${NAMES.length} iconos, ${total} bytes`);
