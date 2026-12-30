// Genera las portadas ilustrativas (1200x750) de los proyectos que no están destacados.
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
const heights = [40, 90, 150, 110, 220, 300, 240, 180, 330, 270, 190, 120, 70];
const bars = heights
	.map((h, i) => `<rect x="${668 + i * 33}" y="${375 - h / 2}" width="20" height="${h}" rx="10" fill="url(#accent)"/>`)
	.join('');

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

// Título a la izquierda con sus tecnologías; la ilustración va a la derecha
const heading = (lines, tech, size = 104) => `
	${lines
		.map(
			(line, i) =>
				`<text x="130" y="${330 + (i - lines.length + 1) * size * 0.95 + i * 10}" font-family="${FONT}" font-size="${size}" font-weight="700" fill="url(#accent)">${line}</text>`
		)
		.join('')}
	<rect x="134" y="${380}" width="120" height="6" rx="3" fill="url(#accent)"/>
	${tech
		.map(
			(row, i) =>
				`<text x="130" y="${450 + i * 54}" font-family="${FONT}" font-size="38" font-weight="500" fill="#dcd8fc">${row}</text>`
		)
		.join('')}
`;

const panel = (x, y, width, height, extra = '') =>
	`<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="28" fill="#190230" fill-opacity="0.75" stroke="url(#accent)" stroke-width="5" ${extra}/>`;

// Reproductor: ecualizador
const goMusic = cover(`
	${heading(['Go Music'], ['Go · Windows', 'DSD · FLAC · WASAPI'])}
	${bars}
`);

// Servicio (pila de servidores) y sus métricas
const rustApi = cover(`
	${heading(['Rust API'], ['Docker · PostgreSQL', 'Prometheus · Grafana'])}
	${[0, 1, 2]
		.map(
			(i) => `
	${panel(720, 120 + i * 96, 350, 76)}
	<circle cx="762" cy="${158 + i * 96}" r="11" fill="#58f9ff"/>
	<rect x="792" y="${151 + i * 96}" width="${150 - i * 24}" height="14" rx="7" fill="#8664ee" fill-opacity="0.7"/>
	<rect x="994" y="${151 + i * 96}" width="44" height="14" rx="7" fill="#dc5898"/>`
		)
		.join('')}
	${panel(720, 428, 350, 212)}
	<polyline points="750,590 796,552 838,568 884,506 930,536 978,480 1040,500" fill="none" stroke="url(#accent)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
	<path d="M750 612H1040" stroke="#8664ee" stroke-opacity="0.5" stroke-width="4"/>
`);

// Reproductor de curso con nube
const lumina = cover(`
	${heading(['Lumina'], ['Azure · Terraform', 'FastAPI · Astro'])}
	${panel(660, 250, 420, 330)}
	<circle cx="870" cy="385" r="66" fill="url(#accent)"/>
	<path d="M850 350 L910 385 L850 420 Z" fill="#190230"/>
	<rect x="696" y="510" width="348" height="10" rx="5" fill="#8664ee" fill-opacity="0.45"/>
	<rect x="696" y="510" width="190" height="10" rx="5" fill="url(#accent)"/>
	<circle cx="886" cy="515" r="14" fill="#dcd8fc"/>
	<path d="M850 215 h150 a46 46 0 0 0 4 -92 a70 70 0 0 0 -132 -16 a54 54 0 0 0 -22 108 Z" fill="#2b1560" stroke="url(#accent)" stroke-width="5" stroke-linejoin="round"/>
`);

// Recibo y cajas de inventario
const erp = cover(`
	${heading(['ERP', 'Mercadito'], ['C# · SQL'])}
	<path d="M690 120 h240 v480 l-30 -22 l-30 22 l-30 -22 l-30 22 l-30 -22 l-30 22 l-30 -22 l-30 22 Z" fill="#dcd8fc"/>
	<rect x="722" y="156" width="120" height="18" rx="9" fill="#5529ae"/>
	${[0, 1, 2, 3, 4]
		.map(
			(i) => `
	<rect x="722" y="${216 + i * 52}" width="${110 - (i % 3) * 18}" height="14" rx="7" fill="#7644e3" fill-opacity="0.6"/>
	<rect x="850" y="${216 + i * 52}" width="48" height="14" rx="7" fill="#c93978" fill-opacity="0.75"/>`
		)
		.join('')}
	<path d="M722 484 H898" stroke="#5529ae" stroke-width="5" stroke-dasharray="12 10"/>
	<rect x="810" y="508" width="88" height="24" rx="12" fill="#5529ae"/>
	${[
		[960, 500],
		[960, 392],
		[1064, 500],
	]
		.map(
			([x, y]) => `
	${panel(x - 20, y, 96, 100)}
	<path d="M${x - 20} ${y + 32} h96 M${x + 28} ${y} v32" stroke="url(#accent)" stroke-width="5" fill="none"/>`
		)
		.join('')}
`);

const covers = [
	['go-music', goMusic],
	['pixel-plus', pixelPlus],
	['rust-api', rustApi],
	['lumina', lumina],
	['erp', erp],
];

for (const [name, svg] of covers) {
	const out = fileURLToPath(new URL(`../src/assets/img/${name}.webp`, import.meta.url));
	await sharp(Buffer.from(svg)).webp({ quality: 90 }).toFile(out);
	console.log(`src/assets/img/${name}.webp generado`);
}
