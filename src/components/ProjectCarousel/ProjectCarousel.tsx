import { useState, useEffect, useRef } from 'react';
import './ProjectCarousel.css';
import { getTranslation } from '../../utils/translations';
// Solo el tipo: las colecciones de iconos no llegan al cliente
import type { IconData } from '../../utils/icons';

interface Project {
	imgSrc: string;
	imgSrcSet?: string;
	imgWidth: number;
	imgHeight: number;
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
// Píxeles a partir de los cuales el gesto es un arrastre y no un clic
const DRAG_START = 8;
const SWIPE_DISTANCE = 50;

function Icon({ data, size }: { data: IconData; size: number }) {
	return (
		<span className="ico" aria-hidden="true">
			<svg width={size} height={size} viewBox={data.viewBox}>
				<use href={`#${data.symbolId}`} />
			</svg>
		</span>
	);
}

function Arrow({ d }: { d: string }) {
	return (
		<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
			<path d={d} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
		</svg>
	);
}

const prefersReducedMotion = () =>
	typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function ProjectCarousel({ projects, icons }: ProjectCarouselProps) {
	const [currentIndex, setCurrentIndex] = useState(0);
	const [isAutoPlaying, setIsAutoPlaying] = useState(() => !prefersReducedMotion());
	const [language, setLanguage] = useState<'es' | 'en'>('es');
	const isHoveredRef = useRef(false);
	const isFocusedRef = useRef(false);

	const [inView, setInView] = useState(false);
	const [pageVisible, setPageVisible] = useState(true);
	// El autoplay solo corre con el carrusel en pantalla y la pestaña visible
	const isRunning = isAutoPlaying && inView && pageVisible;

	// Refs para manipulación imperativa (sin re-renders)
	const containerRef = useRef<HTMLDivElement | null>(null);
	const trackRef = useRef<HTMLDivElement | null>(null);
	const wrapperRef = useRef<HTMLDivElement | null>(null);
	const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
	const dragRef = useRef<{ id: number; x: number; y: number; dragging: boolean } | null>(null);
	// Tras arrastrar, el clic que dispara el navegador se descarta
	const draggedRef = useRef(false);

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

	const pauseAndScheduleResume = () => {
		setIsAutoPlaying(false);
		if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
		resumeTimerRef.current = setTimeout(() => {
			if (!prefersReducedMotion() && !isHoveredRef.current && !isFocusedRef.current) setIsAutoPlaying(true);
		}, 8000);
	};

	const show = (i: number) => {
		// Un enlace del slide que se oculta perdería el foco (inert): pasa al carrusel
		const focused = document.activeElement;
		if (focused?.closest('.carousel-slide') && containerRef.current?.contains(focused)) {
			wrapperRef.current?.focus({ preventScroll: true });
		}
		setCurrentIndex((i + projects.length) % projects.length);
	};
	const goToSlide = (i: number) => { show(i); pauseAndScheduleResume(); };
	const nextSlide = () => goToSlide(currentIndex + 1);
	const prevSlide = () => goToSlide(currentIndex - 1);

	// Se reanuda solo cuando no quedan ni ratón encima ni foco de teclado
	const resumeIfIdle = () => {
		if (!isHoveredRef.current && !isFocusedRef.current && !prefersReducedMotion()) setIsAutoPlaying(true);
	};

	const onKeyDown = (e: React.KeyboardEvent) => {
		if (e.key === 'ArrowLeft') { e.preventDefault(); prevSlide(); }
		if (e.key === 'ArrowRight') { e.preventDefault(); nextSlide(); }
	};

	// ── Arrastre con dedo o ratón ── (touch-action: pan-y deja el scroll vertical al navegador)
	const setDragOffset = (px: number) => {
		const track = trackRef.current;
		if (!track) return;
		track.style.transition = px ? 'none' : '';
		track.style.transform = px ? `translateX(${px}px)` : '';
	};

	const onPointerDown = (e: React.PointerEvent) => {
		draggedRef.current = false;
		if (e.button !== 0) return;
		dragRef.current = { id: e.pointerId, x: e.clientX, y: e.clientY, dragging: false };
	};

	const onPointerMove = (e: React.PointerEvent) => {
		const drag = dragRef.current;
		if (!drag || drag.id !== e.pointerId) return;
		const dx = e.clientX - drag.x;
		if (!drag.dragging) {
			if (Math.abs(dx) < DRAG_START || Math.abs(dx) < Math.abs(e.clientY - drag.y)) return;
			drag.dragging = true;
			draggedRef.current = true;
			e.currentTarget.setPointerCapture(e.pointerId);
			setIsAutoPlaying(false);
		}
		setDragOffset(dx * 0.6);
	};

	const endDrag = (e: React.PointerEvent, cancelled = false) => {
		const drag = dragRef.current;
		if (!drag || drag.id !== e.pointerId) return;
		dragRef.current = null;
		if (!drag.dragging) return;
		setDragOffset(0);
		const dx = e.clientX - drag.x;
		if (!cancelled && Math.abs(dx) > SWIPE_DISTANCE) {
			if (dx < 0) nextSlide();
			else prevSlide();
		} else {
			pauseAndScheduleResume();
		}
	};

	const onClickCapture = (e: React.MouseEvent) => {
		if (!draggedRef.current) return;
		draggedRef.current = false;
		e.preventDefault();
		e.stopPropagation();
	};

	const t = (key: string) => getTranslation(key, language);

	return (
		<div
			className="carousel-container"
			ref={containerRef}
			onKeyDown={onKeyDown}
			// En táctil no hay "salir con el ratón": solo el ratón pausa al pasar
			onPointerEnter={(e) => {
				if (e.pointerType !== 'mouse') return;
				isHoveredRef.current = true;
				setIsAutoPlaying(false);
			}}
			onPointerLeave={(e) => {
				if (e.pointerType !== 'mouse') return;
				isHoveredRef.current = false;
				resumeIfIdle();
			}}
			onFocusCapture={(e) => {
				if (!e.target.matches(':focus-visible')) return;
				isFocusedRef.current = true;
				setIsAutoPlaying(false);
			}}
			onBlurCapture={(e) => {
				if (!isFocusedRef.current || e.currentTarget.contains(e.relatedTarget)) return;
				isFocusedRef.current = false;
				resumeIfIdle();
			}}
		>
			<div className="carousel-featured-label">
				<span>{t('portfolio.featured')}</span>
			</div>

			<div
				ref={wrapperRef}
				className="carousel-wrapper"
				role="region"
				aria-roledescription="carousel"
				aria-label={t('portfolio.featured')}
				tabIndex={0}
				onPointerDown={onPointerDown}
				onPointerMove={onPointerMove}
				onPointerUp={(e) => endDrag(e)}
				onPointerCancel={(e) => endDrag(e, true)}
				onClickCapture={onClickCapture}
				onDragStart={(e) => e.preventDefault()}
			>
				{/* Todos los slides ocupan la misma celda: la altura es la del más alto */}
				<div className="carousel-track" ref={trackRef}>
					{projects.map((project, index) => {
						const offset = index - currentIndex;
						const isActive = offset === 0;
						const isNear = Math.abs(offset) <= 1 || Math.abs(offset) === projects.length - 1;
						const description = language === 'es' ? project.descriptionES : project.descriptionEN;
						const title = language === 'es' ? project.title : (project.titleEN || project.title);

						return (
							<div
								key={index}
								className={`carousel-slide${isActive ? ' active' : ''}`}
								role="group"
								aria-roledescription="slide"
								aria-label={title}
								aria-hidden={!isActive}
								// Los slides ocultos no reciben foco ni se leen (React 18 no tipa inert)
								{...((isActive ? {} : { inert: '' }) as object)}
								style={{ transform: `translateX(${offset * 105}%)` }}
							>
								<div className="carousel-card">
									<div className="carousel-card-media">
										{/* Marco de ventana con las proporciones reales de la captura */}
										<div className="carousel-window">
											<div className="carousel-window-bar" aria-hidden="true">
												<span /><span /><span />
											</div>
											<img
												src={project.imgSrc}
												srcSet={project.imgSrcSet}
												sizes="(max-width: 860px) 92vw, 580px"
												width={project.imgWidth}
												height={project.imgHeight}
												alt={title}
												draggable={false}
												loading={inView && isNear ? 'eager' : 'lazy'}
												decoding="async"
											/>
										</div>
									</div>

									<div className="carousel-card-content">
										<h3 className="carousel-card-title">{title}</h3>
										<p className="carousel-card-description">{description}</p>
										<div className="carousel-card-skills">
											{project.skills.map((skill, i) => (
												<Icon key={i} data={skill} size={28} />
											))}
										</div>
										<div className="carousel-card-buttons">
											{project.repoURL && (
												<a href={project.repoURL} target="_blank" rel="noopener noreferrer" className="carousel-btn-link">
													<Icon data={icons.repo} size={18} />
													{t('buttons.repo')}
												</a>
											)}
											{project.demoURL && (
												<a href={project.demoURL} target="_blank" rel="noopener noreferrer" className="carousel-btn-link carousel-btn-demo">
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
						onAnimationEnd={() => show(currentIndex + 1)}
					/>
				</div>
				<span className="carousel-slide-counter">
					{String(projects.length).padStart(2, '0')}
				</span>
			</div>

			<div className="carousel-controls">
				<button type="button" className="carousel-btn" onClick={prevSlide} aria-label={t('buttons.prevProject')}>
					<Arrow d="M15 18l-6-6 6-6" />
				</button>
				<div className="carousel-dots">
					{projects.map((project, index) => (
						<button
							key={index}
							type="button"
							className={`carousel-dot${index === currentIndex ? ' active' : ''}`}
							onClick={() => goToSlide(index)}
							aria-label={`${t('buttons.goToProject')} ${index + 1}: ${language === 'es' ? project.title : (project.titleEN || project.title)}`}
							aria-current={index === currentIndex ? 'true' : undefined}
						/>
					))}
				</div>
				<button type="button" className="carousel-btn" onClick={nextSlide} aria-label={t('buttons.nextProject')}>
					<Arrow d="M9 18l6-6-6-6" />
				</button>
			</div>
		</div>
	);
}
