// Genera las portadas ilustrativas (1200x750) de Go Music y Pixel Plus.
// Uso: node scripts/generate-covers.mjs
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const FONT = 'Segoe UI, Arial, sans-serif';

// Lienzo común: fondo, rejilla, halos y degradado de acento.
// El contenido queda entre y=90 e y=660, porque la tarjeta recorta los bordes.
const cover = (content) => `
<svg width="1200" height="750" viewBox="0 0 1200 750" xmlns="http://www.w3.org/2000/svg">
	<defs>
		<linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
			<stop offset="0%" stop-color="#190230"/>
			<stop offset="55%" stop-color="#2b1560"/>
			<stop offset="100%" stop-color="#190230"/>
		</linearGradient>
		<linearGradient id="accent" gradientUnits="userSpaceOnUse" x1="150" y1="0" x2="1050" y2="0">
			<stop offset="0%" stop-color="#58f9ff"/>
			<stop offset="100%" stop-color="#df44e7"/>
		</linearGradient>
	</defs>
	<rect width="1200" height="750" fill="url(#bg)"/>
	<g stroke="#8664ee" stroke-opacity="0.12" stroke-width="1">
		${Array.from({ length: 19 }, (_, i) => `<line x1="${(i + 1) * 60}" y1="0" x2="${(i + 1) * 60}" y2="750"/>`).join('')}
		${Array.from({ length: 12 }, (_, i) => `<line x1="0" y1="${(i + 1) * 60}" x2="1200" y2="${(i + 1) * 60}"/>`).join('')}
	</g>
	<circle cx="1050" cy="140" r="220" fill="#7644e3" fill-opacity="0.18"/>
	<circle cx="130" cy="630" r="180" fill="#c93978" fill-opacity="0.14"/>
	${content}
</svg>`;

// Ecualizador: barras redondeadas centradas en una línea media
const heights = [40, 72, 110, 84, 140, 190, 150, 100, 170, 220, 180, 120, 160, 200, 140, 90, 130, 100, 64, 44, 30];
const bars = heights
	.map((h, i) => `<rect x="${190 + i * 40}" y="${510 - h / 2}" width="20" height="${h}" rx="10" fill="url(#accent)"/>`)
	.join('');

const goMusic = cover(`
	<text x="600" y="235" text-anchor="middle" font-family="${FONT}" font-size="120" font-weight="700" fill="url(#accent)">Go Music</text>
	<text x="600" y="315" text-anchor="middle" font-family="${FONT}" font-size="42" font-weight="500" fill="#dcd8fc">DSD · FLAC · WASAPI</text>
	${bars}
`);

// Deslizadores verticales de volumen dentro del teléfono
const sliders = [0.7, 0.4, 0.85]
	.map((level, i) => {
		const x = 844 + i * 68;
		const top = 230;
		const height = 290;
		const knob = top + height * (1 - level);
		return `
	<rect x="${x - 7}" y="${top}" width="14" height="${height}" rx="7" fill="#8664ee" fill-opacity="0.35"/>
	<rect x="${x - 7}" y="${knob}" width="14" height="${top + height - knob}" rx="7" fill="url(#accent)"/>
	<circle cx="${x}" cy="${knob}" r="22" fill="#dcd8fc"/>`;
	})
	.join('');

const pixelPlus = cover(`
	<text x="130" y="380" font-family="${FONT}" font-size="112" font-weight="700" fill="url(#accent)">Pixel Plus</text>
	<rect x="134" y="420" width="120" height="6" rx="3" fill="url(#accent)"/>
	<text x="130" y="495" font-family="${FONT}" font-size="42" font-weight="500" fill="#dcd8fc">Android · Kotlin</text>
	<rect x="770" y="110" width="284" height="530" rx="46" fill="#190230" fill-opacity="0.75" stroke="url(#accent)" stroke-width="6"/>
	<rect x="872" y="136" width="80" height="16" rx="8" fill="#8664ee" fill-opacity="0.6"/>
	${sliders}
	<rect x="862" y="598" width="100" height="8" rx="4" fill="#8664ee" fill-opacity="0.6"/>
`);

for (const [name, svg] of [['go-music', goMusic], ['pixel-plus', pixelPlus]]) {
	const out = fileURLToPath(new URL(`../src/assets/img/${name}.webp`, import.meta.url));
	await sharp(Buffer.from(svg)).webp({ quality: 90 }).toFile(out);
	console.log(`src/assets/img/${name}.webp generado`);
}
