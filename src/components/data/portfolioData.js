import oqhnImg from '../../assets/img/oqhn.webp';
import ephpmImg from '../../assets/img/ephpm.webp';
import focusdbImg from '../../assets/img/focusdb.webp';
import ajedrezImg from '../../assets/img/ajedrez.webp';
import cocuyoImg from '../../assets/img/cocuyo.webp';
import goMusicImg from '../../assets/img/go-music.webp';
import pixelPlusImg from '../../assets/img/pixel-plus.webp';
import rustApiImg from '../../assets/img/rust-api.png';
import luminaImg from '../../assets/img/lumina.jpg';
import erpImg from '../../assets/img/ERP.jpeg';

/**
 * @SofiDev Esto es JSDOC, si consideras que puede ser complicado solo borralo, es un comentario, no afectará en nada
 * @typedef PortafolioData
 * @property {ImageMetadata} imgSrc Imagen importada desde src/assets (optimizada por astro:assets)
 * @property {string} title Titulo de la tarjeta
 * @property {string} [titleEN] Titulo de la tarjeta en inglés (opcional)
 * @property {string[]} skills Array con tus habilidades ej: ['React', 'CSS', 'JavaScript']
 * @property {string} descriptionES La descripcion de la tarjeta en español
 * @property {string} descriptionEN La descripcion de la tarjeta en inglés
 * @property {string} demoURL Url de una pagina de demostración
 * @property {string} repoURL Url del repositorio, ej: https://github.com/usuario/repo ('' si no hay)
 * @property {number} averageBrightness Cuanto brillo tendrá el color de fondo de la tarjeta, ej: 0.1
 * @property {boolean} [featured] Si es true se muestra en el carrusel de destacados
 */

/**
 * @SofiDev Esto es JSDOC, si consideras que puede ser complicado solo borralo, es un comentario, no afectará en nada
 * @type {PortafolioData[]}
 */
export const portafolioData = [
	{
		imgSrc: oqhnImg,
		title: 'Calidad del Aire Honduras - MLOps',
		titleEN: 'Honduras Air Quality - MLOps',
		skills: ['Python', 'scikit-learn', 'FastAPI', 'ONNX', 'Astro', 'React', 'Leaflet', 'Vercel'],
		descriptionES:
			'Mapa en vivo de las estaciones de aire de Honduras con predicción de PM2.5 a 6 horas. Un modelo XGBoost en ONNX se reentrena cada semana en GitHub Actions, con smoke test y rollback automático.',
		descriptionEN:
			'Live map of air stations across Honduras with a 6-hour PM2.5 forecast. An XGBoost model exported to ONNX is retrained weekly on GitHub Actions, with a smoke test and automatic rollback.',
		demoURL: 'https://oqhn-frontend.vercel.app',
		repoURL: 'https://github.com/Franklin-Amador/oqhn-notebook',
		averageBrightness: 0.12,
		featured: true,
	},
	{
		imgSrc: ephpmImg,
		title: 'Honduras en Cifras - Pobreza y Hogares',
		titleEN: 'Honduras in Figures - Poverty and Households',
		skills: ['Python', 'scikit-learn', 'FastAPI', 'ONNX', 'Next.js', 'Tailwind', 'Vercel'],
		descriptionES:
			'Historia interactiva sobre la pobreza en Honduras con encuestas del INE entre 2007 y 2025. Un ETL unifica bases de distintos años y un modelo de clustering clasifica las condiciones de vida por departamento.',
		descriptionEN:
			'Interactive story about poverty in Honduras using national household surveys from 2007 to 2025. An ETL unifies datasets across years and a clustering model rates living conditions by department.',
		demoURL: 'https://frontend-ephpm-2025.vercel.app/',
		repoURL: 'https://github.com/Franklin-Amador/BASE-EPHPM-JULIO-2025',
		averageBrightness: 0.12,
		featured: true,
	},
	{
		imgSrc: focusdbImg,
		title: 'FocusDB - Motor SQL en Go',
		titleEN: 'FocusDB - SQL Engine in Go',
		skills: ['Go', 'PostgreSQL', 'JavaScript', 'Docker'],
		descriptionES:
			'Motor de base de datos propio, compatible con el protocolo de PostgreSQL: se conecta desde psql o DBeaver. Soporta joins, funciones de ventana, triggers e índices, e incluye un estudio web con editor y diagrama de tablas.',
		descriptionEN:
			'A database engine built from scratch that speaks the PostgreSQL wire protocol, so psql and DBeaver can connect to it. Supports joins, window functions, triggers and indexes, and ships with a web studio with an editor and table diagram.',
		demoURL: 'https://db-focus-1.onrender.com',
		repoURL: 'https://github.com/Franklin-Amador/DB_Focus',
		averageBrightness: 0.12,
		featured: true,
	},
	{
		imgSrc: ajedrezImg,
		title: 'Ajedrez Adaptativo',
		titleEN: 'Adaptive Chess',
		skills: ['TypeScript', 'Vite', 'Cloudflare', 'SQLite'],
		descriptionES:
			'App de ajedrez instalable que funciona sin conexión. La IA, basada en Stockfish, aprende dónde sueles fallar y busca esas posiciones. Incluye partidas en línea, retos diarios y entrenadores con tus propias partidas.',
		descriptionEN:
			'Installable chess app that works offline. Its Stockfish-based AI learns where you tend to slip and steers towards those positions. Includes online games, daily puzzles and trainers built from your own games.',
		demoURL: 'https://ajedrez-adaptativo.joelamador55.workers.dev',
		repoURL: 'https://github.com/Franklin-Amador/ajedrez-adaptativo',
		averageBrightness: 0.12,
		featured: true,
	},
	{
		imgSrc: cocuyoImg,
		title: 'Cocuyo - Shell para Windows 11',
		titleEN: 'Cocuyo - Windows 11 Shell',
		skills: ['Rust', 'Windows'],
		descriptionES:
			'Reemplazo nativo de la barra de tareas, el menú Inicio y los ajustes rápidos, escrito en Rust. Es una versión modificada del proyecto abierto Smooth, con diseño propio e indicadores del sistema. En fase temprana.',
		descriptionEN:
			'Native replacement for the taskbar, Start menu and quick settings, written in Rust. A modified version of the open source project Smooth, with its own design and system indicators. Early stage.',
		demoURL: '',
		repoURL: 'https://github.com/Franklin-Amador/CocuyoShell',
		averageBrightness: 0.12,
		featured: true,
	},
	{
		imgSrc: goMusicImg,
		title: 'Go Music - Reproductor Hi-Res',
		titleEN: 'Go Music - Hi-Res Player',
		skills: ['Go', 'Windows'],
		descriptionES:
			'Reproductor de audio de alta resolución para Windows con soporte DSD, FLAC, WAV y MP3. Salida WASAPI exclusiva bit-perfect y filtros propios para la conversión de DSD.',
		descriptionEN:
			'High-resolution audio player for Windows supporting DSD, FLAC, WAV and MP3. Bit-perfect exclusive WASAPI output and custom filters for DSD conversion.',
		demoURL: '',
		repoURL: 'https://github.com/Franklin-Amador/Go-Music',
		averageBrightness: 0.12,
	},
	{
		imgSrc: pixelPlusImg,
		title: 'Pixel Plus',
		skills: ['Kotlin', 'Android'],
		descriptionES:
			'App de Android sin root que añade volumen independiente por app, un panel de volumen propio y accesos rápidos para capturar y bloquear. No pide permiso de Internet.',
		descriptionEN:
			'Rootless Android app that adds independent per-app volume, a custom volume panel and shortcuts to capture and lock. It never asks for Internet permission.',
		demoURL: '',
		repoURL: 'https://github.com/Franklin-Amador/pixel-plus',
		averageBrightness: 0.12,
	},
	{
		imgSrc: rustApiImg,
		title: 'Backend Rust - API Campus Virtual',
		titleEN: 'Rust Backend - Virtual Campus API',
		skills: [
			'Rust',
			'Docker',
			'PostgreSQL',
			'MySQL',
			'MariaDB',
			'Prometheus',
			'Grafana',
			'InfluxDB'
		],
		descriptionES:
			'API REST con arquitectura profesional: containerización multi-etapa, orquestación con Docker Compose, migraciones de PostgreSQL. Proyecto utilizado en investigación Compdes Guatemala 2025.',
		descriptionEN:
			'REST API with professional architecture: multi-stage containerization, Docker Compose orchestration, PostgreSQL migrations. Project used in Compdes Guatemala 2025 research.',
		demoURL: '',
		repoURL: 'https://github.com/Franklin-Amador/seminario-backend-rust',
		averageBrightness: 0.15,
	},
	{
		imgSrc: luminaImg,
		title: 'Lumina - Plataforma de Cursos',
		titleEN: 'Lumina - Course Platform',
		skills: [
			'Azure',
			'Terraform',
			'Docker',
			'SQL Server',
			'FastAPI',
			'Astro',
			'Cloudflare',
			'Firebase'
		],
		descriptionES:
			'Plataforma de cursos online con arquitectura sólida en Azure. Implementa Infrastructure as Code con Terraform, Azure Database y Blob Storage para contenidos multimedia.',
		descriptionEN:
			'Online course platform with solid architecture in Azure. Implements Infrastructure as Code with Terraform, Azure Database and Blob Storage for multimedia content.',
		demoURL: '',
		repoURL: 'https://github.com/Franklin-Amador/Backend-lumina-api',
		averageBrightness: 0.2,
	},
	{
		imgSrc: erpImg,
		title: 'ERP Mercadito',
		skills: ['C#', 'SQL'],
		descriptionES:
			'Sistema ERP completo para gestión de inventario, ventas y reportes. Desarrollado con C# Windows Forms y SQL Server.',
		descriptionEN:
			'Complete ERP system for inventory management, sales and reporting. Developed with C# Windows Forms and SQL Server.',
		demoURL: '',
		// Sin enlace: el repositorio original (esau-bg/ERP_Mercadito) devuelve 404
		repoURL: '',
		averageBrightness: 0.1,
	},
];

const skillIcons = {
	JavaScript: 'skill-icons:javascript',
	React: 'skill-icons:react-dark',
	Astro: 'skill-icons:astro',
	CSS: 'skill-icons:css',
	Sass: 'skill-icons:sass',
	StyledComponents: 'skill-icons:styledcomponents',
	Bootstrap: 'skill-icons:bootstrap',
	Tailwind: 'skill-icons:tailwindcss-dark',
	Python: 'skill-icons:python-dark',
	'C#': 'skill-icons:cs',
	SQL: 'skill-icons:mysql-dark',
	Docker: 'skill-icons:docker',
	Rust: 'skill-icons:rust',
	PostgreSQL: 'skill-icons:postgresql-dark',
	Azure: 'skill-icons:azure-dark',
	Terraform: 'skill-icons:terraform-dark',
	'Next.js': 'skill-icons:nextjs-dark',
	Jupyter: 'logos:jupyter',
	MySQL: 'skill-icons:mysql-dark',
	MariaDB: 'logos:mariadb-icon',
	'SQL Server': 'simple-icons:microsoftsqlserver',
	GraphQL: 'skill-icons:graphql-dark',
	Prometheus: 'logos:prometheus',
	Grafana: 'logos:grafana',
	InfluxDB: 'simple-icons:influxdb',
	FastAPI: 'logos:fastapi-icon',
	Cloudflare: 'logos:cloudflare-icon',
	Firebase: 'logos:firebase-icon',
	Vercel: 'skill-icons:vercel-dark',
	Go: 'skill-icons:golang',
	TypeScript: 'skill-icons:typescript',
	Kotlin: 'skill-icons:kotlin-dark',
	Android: 'logos:android-icon',
	Windows: 'skill-icons:windows-dark',
	ONNX: 'simple-icons:onnx',
	Leaflet: 'simple-icons:leaflet',
	'scikit-learn': 'skill-icons:scikitlearn-dark',
	Vite: 'skill-icons:vite-dark',
	SQLite: 'skill-icons:sqlite'
};

/**
 * @description Se mapea el portafolioData para que tenga los iconos de las habilidades
 * 	Puedes ver Array.map en https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map
 */
export const getPortafolioData = portafolioData.map((item) => {
	return {
		// Se coloca todo el contenido previo del item
		...item,
		// Se cambian las skills por los iconos correspondientes
		skills: item.skills.map((skill) => skillIcons[skill]),
	};
});
