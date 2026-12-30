import { useState, useEffect, useRef } from 'react';
import './ProjectCarousel.css';
import { getTranslation } from '../../utils/translations';
// Solo el tipo: las colecciones de iconos no llegan al cliente
import type { IconData } from '../../utils/icons';

interface Project {
	imgSrc: string;
	imgSrcSet?: string;
	title: string;
	titleEN?: string;
	skills: IconData[];
	descriptionES: string;
	descriptionEN: string;
	demoURL: string;
	repoURL: string;
}

interface ProjectCarouselProps {
	projects: Project[];
	icons: { repo: IconData; demo: IconData };
}

const AUTOPLAY_MS = 5000;

function Icon({ data, size }: { data: IconData; size: number }) {
	return (
		<span className="ico" aria-hidden="true">
			<svg width={size} height={size} viewBox={data.viewBox}>
				<use href={`#${data.symbolId}`} />
			</svg>
		</span>
	);
}

const prefersReducedMotion = () =>
	typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function ProjectCarousel({ projects, icons }: ProjectCarouselProps) {
	const [currentIndex, setCurrentIndex] = useState(0);
	const [isAutoPlaying, setIsAutoPlaying] = useState(() => !prefersReducedMotion());
	const [language, setLanguage] = useState<'es' | 'en'>('es');
	const isHoveredRef = useRef(false);

	const [inView, setInView] = useState(false);
	const [pageVisible, setPageVisible] = useState(true);
	// El autoplay solo corre con el carrusel en pantalla y la pestaña visible
	const isRunning = isAutoPlaying && inView && pageVisible;

	// Refs para manipulación imperativa (sin re-renders)
	const containerRef = useRef<HTMLDivElement | null>(null);
	const activeCardRef = useRef<HTMLDivElement | null>(null);
	const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

	// Language detection
	useEffect(() => {
		const lang = document.documentElement.getAttribute('data-language') as 'es' | 'en' || 'es';
		setLanguage(lang);
		const handler = (e: CustomEvent) => setLanguage(e.detail.language);
		document.addEventListener('languageChanged', handler as EventListener);
		return () => document.removeEventListener('languageChanged', handler as EventListener);
	}, []);

	// Visibilidad del carrusel y de la pestaña
	useEffect(() => {
		const onVisibility = () => setPageVisible(document.visibilityState === 'visible');
		onVisibility();
		document.addEventListener('visibilitychange', onVisibility);

		const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
		if (containerRef.current) observer.observe(containerRef.current);

		return () => {
			document.removeEventListener('visibilitychange', onVisibility);
			observer.disconnect();
			if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
		};
	}, []);

	// Tilt 3D — listener imperativo sobre el card activo, cero re-renders
	useEffect(() => {
		const card = activeCardRef.current;
		if (!card) return;
		if (prefersReducedMotion() || window.matchMedia('(pointer: coarse)').matches) return;

		const onMove = (e: MouseEvent) => {
			const rect = card.getBoundingClientRect();
			const x = ((e.clientX - rect.left - rect.width / 2) / (rect.width / 2)) * 9;
			const y = ((e.clientY - rect.top - rect.height / 2) / (rect.height / 2)) * -7;
			card.style.transform = `perspective(1200px) rotateX(${y}deg) rotateY(${x}deg)`;
			card.style.transition = 'transform 0.1s ease-out';
		};

		const onLeave = () => {
			card.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg)';
			card.style.transition = 'transform 0.45s ease-out';
		};

		card.addEventListener('mousemove', onMove);
		card.addEventListener('mouseleave', onLeave);
		return () => {
			card.removeEventListener('mousemove', onMove);
			card.removeEventListener('mouseleave', onLeave);
		};
	}, [currentIndex]);

	const pauseAndScheduleResume = () => {
		setIsAutoPlaying(false);
		if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
		resumeTimerRef.current = setTimeout(() => {
			if (!prefersReducedMotion() && !isHoveredRef.current) setIsAutoPlaying(true);
		}, 8000);
	};

	const goToSlide = (i: number) => { setCurrentIndex(i); pauseAndScheduleResume(); };
	const nextSlide = () => { setCurrentIndex((p) => (p + 1) % projects.length); pauseAndScheduleResume(); };
	const prevSlide = () => { setCurrentIndex((p) => (p - 1 + projects.length) % projects.length); pauseAndScheduleResume(); };

	const pauseOnInteract = () => {
		isHoveredRef.current = true;
		setIsAutoPlaying(false);
	};

	const resumeAfterInteract = () => {
		isHoveredRef.current = false;
		if (!prefersReducedMotion()) setIsAutoPlaying(true);
	};

	const onKeyDown = (e: React.KeyboardEvent) => {
		if (e.key === 'ArrowLeft') { e.preventDefault(); prevSlide(); }
		if (e.key === 'ArrowRight') { e.preventDefault(); nextSlide(); }
	};

	const t = (key: string) => getTranslation(key, language);

	return (
		<div className="carousel-container" ref={containerRef}>
			<div className="carousel-featured-label">
				<span>{t('portfolio.featured')}</span>
			</div>

			<div
				className="carousel-wrapper"
				role="region"
				aria-roledescription="carousel"
				aria-label={t('portfolio.featured')}
				tabIndex={0}
				onKeyDown={onKeyDown}
				onMouseEnter={pauseOnInteract}
				onMouseLeave={resumeAfterInteract}
				onFocusCapture={pauseOnInteract}
				onBlurCapture={resumeAfterInteract}
			>
				<button className="carousel-btn carousel-btn-prev" onClick={prevSlide} aria-label={t('buttons.prevProject')}>
					<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor">
						<path d="M15 18l-6-6 6-6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
					</svg>
				</button>

				<div className="carousel-track">
					{projects.map((project, index) => {
						const offset = index - currentIndex;
						const isActive = offset === 0;
						const description = language === 'es' ? project.descriptionES : project.descriptionEN;
						const title = language === 'es' ? project.title : (project.titleEN || project.title);

						return (
							// Wrapper: sólo posicionamiento — React lo controla
							<div
								key={index}
								className="carousel-slide"
								aria-hidden={!isActive}
								style={{
									transform: `translateX(${offset * 110}%) scale(${isActive ? 1 : 0.82})`,
									opacity: Math.abs(offset) > 1 ? 0 : isActive ? 1 : 0.45,
									zIndex: isActive ? 10 : Math.abs(offset) > 1 ? 0 : 5,
									pointerEvents: isActive ? 'auto' : 'none',
									transition: 'transform 0.6s cubic-bezier(0.4,0,0.2,1), opacity 0.6s ease',
								}}
							>
								{/* Card interior: border-radius + tilt imperativo */}
								<div
									className={`carousel-card${isActive ? ' active' : ''}`}
									ref={isActive ? activeCardRef : null}
								>
									<div className="carousel-card-image">
										<img
											src={project.imgSrc}
											srcSet={project.imgSrcSet}
											sizes="(max-width: 768px) 100vw, 60vw"
											alt={title}
											loading="lazy"
										/>
									</div>

									<div className="carousel-card-content">
										<h3 className="carousel-card-title">{title}</h3>
										<p className="carousel-card-description">{description}</p>
										<div className="carousel-card-skills">
											{project.skills.map((skill, i) => (
												<Icon key={i} data={skill} size={30} />
											))}
										</div>
										<div className="carousel-card-buttons">
											{project.repoURL && (
												<a href={project.repoURL} target="_blank" rel="noopener noreferrer" className="carousel-btn-link" tabIndex={isActive ? 0 : -1}>
													<Icon data={icons.repo} size={18} />
													{t('buttons.repo')}
												</a>
											)}
											{project.demoURL && (
												<a href={project.demoURL} target="_blank" rel="noopener noreferrer" className="carousel-btn-link carousel-btn-demo" tabIndex={isActive ? 0 : -1}>
													<Icon data={icons.demo} size={18} />
													{t('buttons.viewDemo')}
												</a>
											)}
										</div>
									</div>
								</div>
							</div>
						);
					})}
				</div>

				<button className="carousel-btn carousel-btn-next" onClick={nextSlide} aria-label={t('buttons.nextProject')}>
					<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor">
						<path d="M9 18l6-6-6-6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
					</svg>
				</button>
			</div>

			{/* La animación CSS marca el ritmo del autoplay: al terminar, avanza */}
			<div className="carousel-progress-wrap">
				<span className="carousel-slide-counter">
					{String(currentIndex + 1).padStart(2, '0')}
				</span>
				<div className="carousel-progress">
					<div
						key={`${currentIndex}-${isRunning}`}
						className={`carousel-progress-fill${isRunning ? ' running' : ''}`}
						style={{ animationDuration: `${AUTOPLAY_MS}ms` }}
						onAnimationEnd={() => setCurrentIndex((p) => (p + 1) % projects.length)}
					/>
				</div>
				<span className="carousel-slide-counter">
					{String(projects.length).padStart(2, '0')}
				</span>
			</div>
		</div>
	);
}
