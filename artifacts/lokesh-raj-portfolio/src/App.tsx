import { useEffect, useRef, useState, type FormEvent, type PointerEvent as ReactPointerEvent, type ReactNode, type TouchEvent as ReactTouchEvent, type WheelEvent as ReactWheelEvent } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  ChevronDown,
  Clipboard,
  Cloud,
  Code2,
  Database,
  Github,
  Linkedin,
  Mail,
  Menu,
  Send,
  Server,
  Sparkles,
  Terminal,
  X,
} from 'lucide-react';

type Particle = {
  x: number;
  y: number;
  r: number;
  opacity: number;
  speed: number;
  drift: number;
  phase: number;
};

type TitleParticle = {
  x: number;
  y: number;
  tx: number;
  ty: number;
  vx: number;
  vy: number;
  r: number;
  opacity: number;
  phase: number;
};

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const coreStack = ['Python', 'FastAPI', 'PostgreSQL', 'Docker', 'AWS', 'Git', 'REST APIs', 'Linux'];
const learningStack = ['LLMs', 'LangChain', 'Vector DBs', 'Agents', 'RAG', 'Prompt Engineering'];

function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext('2d');
    if (!context) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const particles: Particle[] = [];
    let animationFrame = 0;
    let width = 0;
    let height = 0;
    let pixelRatio = 1;

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * pixelRatio;
      canvas.height = height * pixelRatio;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      if (particles.length === 0) {
        for (let index = 0; index < 90; index += 1) {
          particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            r: Math.random() * 1.6 + 0.2,
            opacity: Math.random() * 0.55 + 0.08,
            speed: Math.random() * 0.35 + 0.08,
            drift: (Math.random() - 0.5) * 0.25,
            phase: Math.random() * Math.PI * 2,
          });
        }
      }
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      particles.forEach((particle) => {
        if (!reduceMotion) {
          particle.y -= particle.speed;
          particle.x += particle.drift;
          particle.phase += 0.012;
          if (particle.y < -5) particle.y = height + 5;
          if (particle.x < -5) particle.x = width + 5;
          if (particle.x > width + 5) particle.x = -5;
        }
        const opacity = particle.opacity * (0.65 + 0.35 * Math.sin(particle.phase));
        const glow = context.createRadialGradient(particle.x, particle.y, 0, particle.x, particle.y, particle.r * 2.5);
        glow.addColorStop(0, `rgba(239, 246, 224, ${opacity})`);
        glow.addColorStop(1, 'rgba(239, 246, 224, 0)');
        context.fillStyle = glow;
        context.beginPath();
        context.arc(particle.x, particle.y, particle.r * 2.5, 0, Math.PI * 2);
        context.fill();
      });
      animationFrame = window.requestAnimationFrame(draw);
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    draw();
    return () => {
      window.cancelAnimationFrame(animationFrame);
      observer.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 z-[2] h-full w-full" aria-hidden="true" />;
}

function ParticleTitle() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext('2d');
    if (!context) return;
    let animationFrame = 0;
    let observer: ResizeObserver | undefined;
    let titleParticles: TitleParticle[] = [];
    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let cursorX = -9999;
    let cursorY = -9999;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const buildTargets = () => {
      const offscreen = document.createElement('canvas');
      offscreen.width = width;
      offscreen.height = height;
      const offscreenContext = offscreen.getContext('2d');
      if (!offscreenContext) return [];
      const fontSize = Math.min(width * 0.086, 90);
      const leading = fontSize * 1.08;
      offscreenContext.fillStyle = '#f4f2eb';
      offscreenContext.textAlign = 'center';
      offscreenContext.textBaseline = 'middle';
      offscreenContext.font = `italic ${fontSize}px "Instrument Serif", Georgia, serif`;
      offscreenContext.fillText('Lokesh Raj', width / 2, height / 2 - leading * 0.5);
      offscreenContext.font = `italic ${Math.max(fontSize * 0.74, 22)}px "Instrument Serif", Georgia, serif`;
      offscreenContext.fillText('Backend & AI Engineer', width / 2, height / 2 + leading * 0.52);
      const pixels = offscreenContext.getImageData(0, 0, width, height).data;
      const targets: Array<{ tx: number; ty: number }> = [];
      for (let y = 0; y < height; y += 3) {
        for (let x = 0; x < width; x += 3) {
          if (pixels[(y * width + x) * 4 + 3] > 100) targets.push({ tx: x, ty: y });
        }
      }
      return targets;
    };

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      width = Math.max(1, Math.floor(bounds.width));
      height = Math.max(1, Math.floor(bounds.height));
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * pixelRatio;
      canvas.height = height * pixelRatio;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      const targets = buildTargets();
      titleParticles = targets.map(({ tx, ty }) => ({
        x: Math.random() * width,
        y: Math.random() < 0.5 ? -Math.random() * height : height + Math.random() * height,
        tx,
        ty,
        vx: 0,
        vy: 0,
        r: Math.random() * 0.85 + 0.45,
        opacity: reduceMotion ? 1 : 0,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      titleParticles.forEach((particle) => {
        if (!reduceMotion) {
          const dx = particle.x - cursorX;
          const dy = particle.y - cursorY;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < 90) {
            const strength = (1 - distance / 90) * 7;
            particle.vx += (dx / Math.max(distance, 1)) * strength;
            particle.vy += (dy / Math.max(distance, 1)) * strength;
          }
          particle.vx += (particle.tx - particle.x) * 0.055;
          particle.vy += (particle.ty - particle.y) * 0.055;
          particle.vx *= 0.82;
          particle.vy *= 0.82;
          particle.x += particle.vx;
          particle.y += particle.vy;
          particle.phase += 0.01;
          particle.opacity = Math.min(1, particle.opacity + 0.022);
        }
        const nearDistance = Math.sqrt((particle.x - cursorX) ** 2 + (particle.y - cursorY) ** 2);
        const nearFactor = Math.max(0, 1 - nearDistance / 90);
        if (nearFactor > 0) {
          const glow = context.createRadialGradient(particle.x, particle.y, 0, particle.x, particle.y, particle.r * 4);
          glow.addColorStop(0, `rgba(215,255,96,${nearFactor * 0.45})`);
          glow.addColorStop(1, 'rgba(215,255,96,0)');
          context.fillStyle = glow;
          context.beginPath();
          context.arc(particle.x, particle.y, particle.r * 4, 0, Math.PI * 2);
          context.fill();
        }
        context.fillStyle = `rgba(244,242,235,${particle.opacity})`;
        context.beginPath();
        context.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
        context.fill();
      });
      animationFrame = window.requestAnimationFrame(draw);
    };

    const handlePointerMove = (event: PointerEvent) => {
      const bounds = canvas.getBoundingClientRect();
      cursorX = event.clientX - bounds.left;
      cursorY = event.clientY - bounds.top;
    };
    const handlePointerLeave = () => {
      cursorX = -9999;
      cursorY = -9999;
    };

    void document.fonts?.load('italic 80px "Instrument Serif"').then(resize);
    resize();
    observer = new ResizeObserver(resize);
    observer.observe(canvas);
    canvas.addEventListener('pointermove', handlePointerMove);
    canvas.addEventListener('pointerleave', handlePointerLeave);
    draw();

    return () => {
      window.cancelAnimationFrame(animationFrame);
      observer?.disconnect();
      canvas.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="title-canvas" aria-hidden="true" />;
}

function useRevealObserver() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('is-visible')),
      { threshold: 0.12, rootMargin: '0px 0px -50px' },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}

function Navbar({ activeSection }: { activeSection: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed left-1/2 top-4 z-50 w-[calc(100%-2rem)] max-w-4xl -translate-x-1/2">
      <div className={`liquid-glass rounded-full px-4 transition-shadow duration-500 ${scrolled ? 'shadow-[0_18px_70px_rgba(0,0,0,.5)]' : ''}`}>
        <div className="flex h-14 items-center justify-between gap-4">
          <a href="#top" onClick={closeMenu} className="font-display text-xl italic tracking-[-.04em] text-[#f4f2eb]" data-testid="link-brand">
            Lokesh<span className="text-[#d7ff60]">.</span>raj
          </a>
          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`text-sm transition-colors ${activeSection === item.href.slice(1) ? 'text-[#d7ff60]' : 'text-[#f4f2eb]/65 hover:text-[#f4f2eb]'}`}
                data-testid={`link-nav-${item.label.toLowerCase()}`}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a href="#contact" className="hidden items-center gap-1.5 rounded-full bg-[#f4f2eb] px-4 py-2 text-sm font-medium text-[#090909] transition-transform hover:-translate-y-0.5 md:flex" data-testid="link-say-hi">
            Say hi <ArrowUpRight size={14} strokeWidth={1.8} />
          </a>
          <button type="button" onClick={() => setMenuOpen((open) => !open)} className="rounded-full p-2 text-[#f4f2eb] md:hidden" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} data-testid="button-mobile-menu">
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
        {menuOpen && (
          <nav className="border-t border-white/10 py-4 md:hidden" aria-label="Mobile navigation">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <a key={item.href} href={item.href} onClick={closeMenu} className="rounded-xl px-3 py-3 text-sm text-[#f4f2eb]/72 hover:bg-white/10 hover:text-[#d7ff60]" data-testid={`link-mobile-nav-${item.label.toLowerCase()}`}>
                  {item.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}

function Hero({ scrollY }: { scrollY: number }) {
  const progress = Math.min(scrollY / (window.innerHeight * 0.6), 1);
  const heroStyle = {
    transform: `translateY(${progress * 45}px)`,
    opacity: 1 - progress * 0.72,
  };

  return (
    <section id="top" className="ink-section relative flex min-h-[680px] items-center justify-center overflow-hidden px-6 pb-20 pt-32 md:min-h-[100svh]" aria-labelledby="hero-title">
      <div className="hero-grid absolute inset-0" aria-hidden="true" />
      <div className="hero-orb absolute -right-40 top-20 h-[520px] w-[520px] opacity-80" aria-hidden="true" />
      <div className="hero-orb absolute -left-60 bottom-[-180px] h-[600px] w-[600px] opacity-35" aria-hidden="true" />
      <ParticleCanvas />
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center text-center" style={heroStyle}>
        <div className="liquid-glass mb-7 inline-flex items-center gap-2 rounded-full px-4 py-2" data-testid="status-hero">
          <span className="h-1.5 w-1.5 rounded-full bg-[#d7ff60] shadow-[0_0_12px_rgba(215,255,96,.8)]" />
          <span className="font-mono text-[10px] uppercase tracking-[.16em] text-[#d7ff60]">CTS intern</span>
          <span className="text-xs text-[#f4f2eb]/55">Building backend brain, training for AI.</span>
        </div>
        <div id="hero-title" className="relative w-full max-w-[960px]">
          <h1 className="sr-only">Lokesh Raj — Backend and AI Engineer</h1>
          <ParticleTitle />
        </div>
          <p className="mx-auto mt-3 max-w-xl text-balance text-[1.05rem] leading-relaxed text-[#f4f2eb]/74 md:text-lg" data-testid="text-hero-intro">
          CTS intern by day, backend architect by night. Obsessed with FastAPI, PostgreSQL, Docker, AWS, and LLM Agents.
        </p>
        <div className="relative mt-8 h-12 w-full max-w-xl" aria-label="Core technologies">
          {['FastAPI', 'PostgreSQL', 'Docker', 'AWS'].map((skill, index) => (
            <span
              key={skill}
              className="pill-float liquid-glass absolute rounded-full px-3 py-1.5 font-mono text-[10px] uppercase tracking-[.1em] text-[#f4f2eb]/72"
              style={{
                left: `${index * 25 + (index % 2 ? 7 : 0)}%`,
                top: index % 2 ? '18px' : 0,
              }}
              data-testid={`pill-hero-${skill.toLowerCase()}`}
            >
              {skill}
            </span>
          ))}
        </div>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <a href="#projects" className="liquid-glass-strong inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-[#f4f2eb] transition-transform hover:-translate-y-1" data-testid="link-explore-projects">
            Explore projects <ArrowUpRight size={15} />
          </a>
          <a href="#contact" className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm text-[#f4f2eb]/58 transition-colors hover:text-[#d7ff60]" data-testid="link-lets-talk">
            Let&apos;s talk <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
      <a href="#about" className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[#f4f2eb]/35 transition-colors hover:text-[#d7ff60]" aria-label="Scroll to about section" data-testid="link-scroll-about">
        <span className="font-mono text-[9px] uppercase tracking-[.18em]">Scroll to explore</span>
        <ChevronDown size={15} className="animate-bounce" />
      </a>
    </section>
  );
}

function SectionHeading({ badge, children, detail }: { badge: string; children: ReactNode; detail?: string }) {
  return (
    <div className="reveal mx-auto max-w-3xl text-center">
      <span className="section-badge mb-6" data-testid={`badge-${badge.toLowerCase().replace(/\s/g, '-')}`}>{badge}</span>
      <h2 className="font-display text-balance text-5xl leading-[.94] tracking-[-.045em] text-[#f4f2eb] md:text-7xl">{children}</h2>
      {detail && <p className="mx-auto mt-7 max-w-2xl text-[1.05rem] leading-relaxed text-[#f4f2eb]/74">{detail}</p>}
    </div>
  );
}

function AboutSection() {
  const highlights = [
    { icon: GraduationMark, title: 'CTS Intern', body: 'Learning in public, shipping in private.' },
    { icon: Server, title: 'Logistics Platform', body: 'Real-world systems with real constraints.' },
    { icon: Sparkles, title: 'LLM Agents', body: 'Turning curiosity into useful autonomy.' },
    { icon: Terminal, title: 'Chai & Code', body: 'The ritual behind the late-night commits.' },
  ];

  return (
    <section id="about" className="ink-section relative overflow-hidden px-6 py-28 md:py-36" aria-labelledby="about-heading">
      <div className="mx-auto max-w-5xl">
        <SectionHeading badge="About me" detail="Currently an intern at CTS, turning backend fundamentals in FastAPI and PostgreSQL into AI-shaped superpowers. Shipping a real-world logistics platform while mastering LLMs and autonomous agents.">
          <span id="about-heading">From servers &amp; schemas<br /><em className="text-[#d7ff60]">to models &amp; agents.</em></span>
        </SectionHeading>
        <div className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map(({ icon: Icon, title, body }, index) => (
            <article key={title} className="reveal liquid-glass rounded-[1.5rem] p-5" style={{ transitionDelay: `${index * 90}ms` }} data-testid={`card-highlight-${index}`}>
              <Icon size={20} strokeWidth={1.3} className="mb-8 text-[#d7ff60]" />
              <h3 className="text-lg text-[#f4f2eb]">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#f4f2eb]/58">{body}</p>
            </article>
          ))}
        </div>
      </div>
      <div className="pointer-events-none absolute -right-24 top-1/2 h-72 w-72 rounded-full bg-[#d7ff60]/[.04] blur-3xl" aria-hidden="true" />
    </section>
  );
}

function GraduationMark() {
  return <Code2 size={20} strokeWidth={1.3} />;
}

function PortraitSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef(0);
  const touchStartYRef = useRef<number | null>(null);
  const reducedMotionRef = useRef(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [imageState, setImageState] = useState<'loading' | 'ready' | 'missing'>('loading');

  const setRevealProgress = (nextProgress: number) => {
    const clampedProgress = Math.max(0, Math.min(1, nextProgress));
    progressRef.current = clampedProgress;
    setScrollProgress(clampedProgress);
  };

  useEffect(() => {
    reducedMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotionRef.current) setRevealProgress(1);
  }, []);

  const isSectionAtRevealStart = () => {
    const section = sectionRef.current;
    if (!section) return false;
    const bounds = section.getBoundingClientRect();
    return bounds.top <= 14 && bounds.bottom > window.innerHeight * 0.5;
  };

  const handleWheel = (event: ReactWheelEvent<HTMLElement>) => {
    if (reducedMotionRef.current) return;
    const progress = progressRef.current;
    const delta = event.deltaY;

    if (delta > 0 && progress < 1 && isSectionAtRevealStart()) {
      event.preventDefault();
      setRevealProgress(progress + delta / 680);
      return;
    }

    if (delta < 0 && progress > 0 && isSectionAtRevealStart()) {
      event.preventDefault();
      setRevealProgress(progress + delta / 680);
    }
  };

  const handleTouchStart = (event: ReactTouchEvent<HTMLElement>) => {
    touchStartYRef.current = event.touches[0]?.clientY ?? null;
  };

  const handleTouchMove = (event: ReactTouchEvent<HTMLElement>) => {
    if (reducedMotionRef.current || touchStartYRef.current === null) return;
    const currentY = event.touches[0]?.clientY ?? touchStartYRef.current;
    const delta = touchStartYRef.current - currentY;
    const progress = progressRef.current;

    if (delta > 0 && progress < 1 && isSectionAtRevealStart()) {
      event.preventDefault();
      setRevealProgress(progress + delta / 560);
      touchStartYRef.current = currentY;
      return;
    }

    if (delta < 0 && progress > 0 && isSectionAtRevealStart()) {
      event.preventDefault();
      setRevealProgress(progress + delta / 560);
      touchStartYRef.current = currentY;
    }
  };

  const handleTouchEnd = () => {
    touchStartYRef.current = null;
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const normalizedX = (event.clientX - bounds.left) / bounds.width - 0.5;
    const normalizedY = (event.clientY - bounds.top) / bounds.height - 0.5;
    setTilt({ x: normalizedY * -4, y: normalizedX * 5 });
  };

  const frameWidth = Math.min(Math.max(window.innerWidth * (0.34 + scrollProgress * 0.48), 220), 980);
  const frameHeight = Math.min(Math.max(window.innerHeight * (0.46 + scrollProgress * 0.17), 320), 680);
  const frameStyle = {
    width: `${frameWidth}px`,
    height: `${frameHeight}px`,
    opacity: 0.56 + scrollProgress * 0.44,
    transform: `perspective(1400px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translate3d(${tilt.y * 1.2}px, ${(1 - scrollProgress) * 18 + tilt.x * 1.2}px, 0)`,
  };
  const fallbackText = imageState === 'missing' ? 'Portrait asset not found' : 'Portrait slot';

  return (
    <section
      ref={sectionRef}
      className="ink-section portrait-stage relative min-h-[155svh] overflow-hidden px-6"
      aria-labelledby="portrait-heading"
      onWheel={handleWheel}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <div className="sticky top-0 flex h-[100svh] min-h-[620px] flex-col items-center justify-center py-20">
        <div className="absolute left-0 right-0 top-1/2 mx-auto flex max-w-5xl -translate-y-1/2 items-center justify-between px-6 md:px-10">
          <span className="reveal font-mono text-[10px] uppercase tracking-[.18em] text-[#f4f2eb]/48">Portrait / 01</span>
          <span className="reveal font-mono text-[10px] uppercase tracking-[.18em] text-[#f4f2eb]/48">
            {scrollProgress >= 1 ? 'Portrait revealed' : 'Scroll to reveal'}
          </span>
        </div>
        <div className="relative z-10 mb-7 text-center">
          <span className="section-badge reveal mb-5">A quiet technical mind</span>
          <h2 id="portrait-heading" className="reveal font-display text-4xl italic tracking-[-.04em] text-[#f4f2eb] md:text-6xl">
            The person behind<br /><em className="text-[#d7ff60]">the systems.</em>
          </h2>
        </div>
        <div
          className="portrait-frame group relative flex shrink-0 cursor-grab items-center justify-center overflow-hidden rounded-[2rem] border border-white/15 active:cursor-grabbing"
          style={frameStyle}
          onPointerMove={handlePointerMove}
          onPointerLeave={() => setTilt({ x: 0, y: 0 })}
          tabIndex={0}
          role="group"
          aria-label="Portrait frame; upload /lokesh-raj-photo.jpg to add a portrait"
          aria-describedby="portrait-description"
          data-testid="portrait-frame"
        >
          <img
            src="/lokesh-raj-photo.jpg"
            alt="Lokesh Raj portrait"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${imageState === 'ready' ? 'opacity-100' : 'opacity-0'}`}
            onLoad={() => setImageState('ready')}
            onError={() => setImageState('missing')}
            data-testid="img-lokesh-portrait"
          />
          <div className={`absolute inset-0 flex flex-col items-center justify-center px-8 text-center transition-opacity duration-500 ${imageState === 'ready' ? 'pointer-events-none opacity-0' : 'opacity-100'}`} role="status" aria-live="polite">
            <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-full border border-[#d7ff60]/35 bg-[#d7ff60]/[.08] text-[#d7ff60]">
              <span className="h-3 w-3 rounded-full bg-[#d7ff60] shadow-[0_0_24px_rgba(215,255,96,.75)]" />
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[.18em] text-[#d7ff60]">{fallbackText}</span>
            <p id="portrait-description" className="mt-4 max-w-xs text-sm leading-relaxed text-[#f4f2eb]/72">
              Upload a portrait to <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-[#f4f2eb]">/lokesh-raj-photo.jpg</code> to complete this frame.
            </p>
            <span className="mt-6 font-mono text-[9px] uppercase tracking-[.12em] text-[#f4f2eb]/40">Asset intentionally absent</span>
          </div>
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(215,255,96,.14),transparent_48%),linear-gradient(180deg,transparent,rgba(0,0,0,.45))]" aria-hidden="true" />
          <span className="pointer-events-none absolute bottom-6 left-6 font-mono text-[9px] uppercase tracking-[.15em] text-[#f4f2eb]/42">lokesh.raj / backend + ai</span>
          <span className="pointer-events-none absolute bottom-6 right-6 font-mono text-[9px] uppercase tracking-[.15em] text-[#d7ff60]/60">{Math.round(scrollProgress * 100)}%</span>
        </div>
        <p className="sr-only">Portrait frame expands as you scroll through this section. Scrolling pauses until the frame is fully revealed, then continues to the next section. On pointer devices, move across the frame for a bounded tilt effect.</p>
      </div>
    </section>
  );
}

function MarqueeRow({ label, items, reverse = false }: { label: string; items: string[]; reverse?: boolean }) {
  const repeated = [...items, ...items, ...items];
  return (
    <div className="reveal mt-12 overflow-hidden">
      <div className="mb-3 flex items-center justify-between px-1">
        <span className="font-mono text-[10px] uppercase tracking-[.16em] text-[#d7ff60]">{label}</span>
        <span className="font-mono text-[10px] uppercase tracking-[.16em] text-[#f4f2eb]/36">{String(items.length).padStart(2, '0')} tools</span>
      </div>
      <div className="relative -mx-6 overflow-hidden py-2">
        <div className={`marquee-track ${reverse ? 'reverse' : ''}`}>
          {repeated.map((item, index) => (
            <span key={`${item}-${index}`} className="mx-1.5 inline-flex items-center gap-4 rounded-full border border-white/10 bg-white/[.035] px-5 py-3 text-sm text-[#f4f2eb]/72 transition-colors hover:border-[#d7ff60]/30 hover:text-[#d7ff60]">
              {item}<span className="h-1 w-1 rounded-full bg-[#d7ff60]/65" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function SkillsSection() {
  return (
    <section id="skills" className="ink-section relative overflow-hidden px-6 py-28 md:py-36" aria-labelledby="skills-heading">
      <div className="mx-auto max-w-5xl">
        <SectionHeading badge="Toolbox">
          <span id="skills-heading">What I build with<br /><em className="text-[#d7ff60]">and what I&apos;m learning.</em></span>
        </SectionHeading>
        <MarqueeRow label="Core stack" items={coreStack} />
        <MarqueeRow label="Currently learning" items={learningStack} reverse />
      </div>
    </section>
  );
}

function TiltCard({ children, testId }: { children: ReactNode; testId: string }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const bounds = card.getBoundingClientRect();
    const rotateX = ((event.clientY - bounds.top) / bounds.height - 0.5) * -5;
    const rotateY = ((event.clientX - bounds.left) / bounds.width - 0.5) * 5;
    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  };
  const reset = () => {
    if (cardRef.current) cardRef.current.style.transform = '';
  };
  return <div ref={cardRef} onPointerMove={handlePointerMove} onPointerLeave={reset} className="project-card liquid-glass reveal relative rounded-[1.6rem] p-6" data-testid={testId}>{children}</div>;
}

function ProjectsSection() {
  return (
    <section id="projects" className="ink-section relative overflow-hidden px-6 py-28 md:py-36" aria-labelledby="projects-heading">
      <div className="mx-auto max-w-5xl">
        <SectionHeading badge="Featured work">
          <span id="projects-heading">Projects worth<br /><em className="text-[#d7ff60]">clicking on.</em></span>
        </SectionHeading>
        <div className="mt-16 grid gap-4 md:grid-cols-3">
          <TiltCard testId="card-project-logistics">
            <div className="flex items-start justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#d7ff60]/25 bg-[#d7ff60]/[.08] text-[#d7ff60]"><Database size={19} strokeWidth={1.4} /></div>
              <span className="font-mono text-[10px] uppercase tracking-[.14em] text-[#d7ff60]">01 / shipped</span>
            </div>
            <h3 className="mt-16 font-display text-3xl italic text-[#f4f2eb]">Logistics<br />Platform</h3>
            <p className="mt-4 text-sm leading-relaxed text-[#f4f2eb]/66">A hardened client site for moving goods, with email notifications, clean CORS boundaries, and a backend that stays calm under pressure.</p>
            <div className="mt-7 flex flex-wrap gap-2">
              {['FastAPI', 'PostgreSQL', 'Docker', 'SQLAlchemy'].map((tag) => <span key={tag} className="rounded-full bg-white/[.08] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[.08em] text-[#f4f2eb]/58">{tag}</span>)}
            </div>
            <div className="mt-7 flex items-center gap-2 text-xs text-[#f4f2eb]/42"><Cloud size={14} /> built for the real world</div>
          </TiltCard>
          <TiltCard testId="card-project-agent-one">
            <div className="flex items-start justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/[.06] text-[#f4f2eb]"><Sparkles size={19} strokeWidth={1.4} /></div>
              <span className="rounded-full border border-[#d7ff60]/25 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[.1em] text-[#d7ff60]">brewing</span>
            </div>
            <h3 className="mt-16 font-display text-3xl italic text-[#f4f2eb]">AI Agent<br />Project</h3>
            <p className="mt-4 text-sm leading-relaxed text-[#f4f2eb]/66">An autonomous system taking shape at the edge of backend engineering and applied intelligence. Details, soon.</p>
            <div className="mt-7 flex flex-wrap gap-2">
              {['LLMs', 'Agents', 'RAG'].map((tag) => <span key={tag} className="rounded-full bg-white/[.08] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[.08em] text-[#f4f2eb]/58">{tag}</span>)}
            </div>
            <div className="mt-7 flex items-center gap-2 text-xs text-[#f4f2eb]/42"><Terminal size={14} /> the first thought is compiling</div>
          </TiltCard>
          <TiltCard testId="card-project-agent-two">
            <div className="flex items-start justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/[.06] text-[#f4f2eb]"><Code2 size={19} strokeWidth={1.4} /></div>
              <span className="rounded-full border border-[#d7ff60]/25 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[.1em] text-[#d7ff60]">brewing</span>
            </div>
            <h3 className="mt-16 font-display text-3xl italic text-[#f4f2eb]">Second<br />Experiment</h3>
            <p className="mt-4 text-sm leading-relaxed text-[#f4f2eb]/66">A quieter experiment in turning language into action. No polished README yet — just a growing trail of useful questions.</p>
            <div className="mt-7 flex flex-wrap gap-2">
              {['LangChain', 'Vector DBs', 'Prompting'].map((tag) => <span key={tag} className="rounded-full bg-white/[.08] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[.08em] text-[#f4f2eb]/58">{tag}</span>)}
            </div>
            <div className="mt-7 flex items-center gap-2 text-xs text-[#f4f2eb]/42"><Server size={14} /> a system in progress</div>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setSubmitted(true);
  };

  const copyEmail = async () => {
    await navigator.clipboard?.writeText('lokeshraj@example.com');
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2400);
  };

  return (
    <section id="contact" className="ink-section relative overflow-hidden px-6 py-28 md:py-40" aria-labelledby="contact-heading">
      <div className="pointer-events-none absolute left-1/2 top-24 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-[#d7ff60]/[.055] blur-[110px]" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <SectionHeading badge="Contact">
          <span id="contact-heading">Let&apos;s build<br /><em className="text-[#d7ff60]">something cool.</em></span>
        </SectionHeading>
        <p className="reveal mx-auto mt-7 max-w-xl text-[1.05rem] leading-relaxed text-[#f4f2eb]/72">Open to backend roles, AI engineering collaborations, and freelance projects.</p>
        <div className="reveal mx-auto mt-12 max-w-2xl text-left">
          {submitted ? (
            <div className="liquid-glass rounded-[1.8rem] px-6 py-16 text-center md:px-16" role="status" data-testid="status-contact-success">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#d7ff60] text-[#090909]"><Check size={25} /></div>
              <h3 className="mt-6 font-display text-4xl italic text-[#f4f2eb]">Message received.</h3>
              <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-[#f4f2eb]/55">Thanks, {form.name}. This is a frontend-only preview, but the intention is very real. I&apos;ll be in touch.</p>
              <button type="button" onClick={() => { setSubmitted(false); setForm({ name: '', email: '', message: '' }); }} className="mt-8 rounded-full border border-white/15 px-5 py-2.5 text-sm text-[#f4f2eb]/65 transition-colors hover:border-[#d7ff60]/40 hover:text-[#d7ff60]" data-testid="button-send-another">
                Send another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="liquid-glass rounded-[1.8rem] p-5 md:p-8" noValidate>
              <div className="grid gap-5 md:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block font-mono text-[10px] uppercase tracking-[.14em] text-[#f4f2eb]/43">Your name</span>
                  <input required value={form.name} onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))} className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-[#f4f2eb] placeholder:text-[#f4f2eb]/25 transition-colors focus:border-[#d7ff60]/60 focus:outline-none" placeholder="How should I call you?" data-testid="input-contact-name" />
                </label>
                <label className="block">
                  <span className="mb-2 block font-mono text-[10px] uppercase tracking-[.14em] text-[#f4f2eb]/43">Email</span>
                  <input required type="email" value={form.email} onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))} className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-[#f4f2eb] placeholder:text-[#f4f2eb]/25 transition-colors focus:border-[#d7ff60]/60 focus:outline-none" placeholder="you@somewhere.com" data-testid="input-contact-email" />
                </label>
              </div>
              <label className="mt-5 block">
                <span className="mb-2 block font-mono text-[10px] uppercase tracking-[.14em] text-[#f4f2eb]/43">Message</span>
                <textarea required rows={5} value={form.message} onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))} className="w-full resize-none rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-[#f4f2eb] placeholder:text-[#f4f2eb]/25 transition-colors focus:border-[#d7ff60]/60 focus:outline-none" placeholder="Tell me what you're thinking about building..." data-testid="input-contact-message" />
              </label>
              <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center">
                <span className="font-mono text-[10px] uppercase tracking-[.1em] text-[#f4f2eb]/30">Usually replies within a day</span>
                <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-[#d7ff60] px-5 py-2.5 text-sm font-medium text-[#090909] transition-transform hover:-translate-y-0.5" data-testid="button-send-message">
                  Send message <Send size={14} />
                </button>
              </div>
            </form>
          )}
        </div>
        <div className="reveal mt-7 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button type="button" onClick={copyEmail} className="liquid-glass inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm text-[#f4f2eb]/72 transition-colors hover:text-[#d7ff60]" aria-live="polite" data-testid="button-copy-email">
            {copied ? <Check size={14} className="text-[#d7ff60]" /> : <Clipboard size={14} />}
            {copied ? 'Copied to clipboard' : 'lokeshraj@example.com'}
          </button>
          <div className="flex items-center gap-2">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="liquid-glass flex h-10 w-10 items-center justify-center rounded-full text-[#f4f2eb]/60 transition-colors hover:text-[#d7ff60]" aria-label="Lokesh on GitHub" data-testid="link-github"><Github size={16} /></a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="liquid-glass flex h-10 w-10 items-center justify-center rounded-full text-[#f4f2eb]/60 transition-colors hover:text-[#d7ff60]" aria-label="Lokesh on LinkedIn" data-testid="link-linkedin"><Linkedin size={16} /></a>
            <a href="mailto:lokeshraj@example.com" className="liquid-glass flex h-10 w-10 items-center justify-center rounded-full text-[#f4f2eb]/60 transition-colors hover:text-[#d7ff60]" aria-label="Email Lokesh" data-testid="link-email"><Mail size={16} /></a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const goTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  return (
    <footer className="ink-section px-6 pb-10" aria-label="Footer">
      <div className="mx-auto max-w-5xl">
        <div className="hairline" />
        <div className="flex flex-col items-start justify-between gap-4 pt-7 text-xs text-[#f4f2eb]/35 sm:flex-row sm:items-center">
          <span data-testid="text-footer">© 2026 Lokesh Raj. Built with React &amp; Vite.</span>
          <button type="button" onClick={goTop} className="inline-flex items-center gap-2 transition-colors hover:text-[#d7ff60]" data-testid="button-back-to-top">
            Back to top <ArrowDown size={13} className="rotate-180" />
          </button>
        </div>
      </div>
    </footer>
  );
}

function App() {
  const [scrollY, setScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState('about');
  useRevealObserver();

  useEffect(() => {
    const sections = navItems.map((item) => document.querySelector(item.href));
    const handleScroll = () => {
      setScrollY(window.scrollY);
      const current = sections.reduce((active, section) => {
        if (section && window.scrollY >= section.getBoundingClientRect().top + window.scrollY - 180) return section.id;
        return active;
      }, 'about');
      setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-[100dvh] bg-[#000] text-[#f4f2eb]">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-full focus:bg-[#d7ff60] focus:px-4 focus:py-2 focus:text-sm focus:text-[#090909]" data-testid="link-skip-content">Skip to content</a>
      <div className="grain-overlay" aria-hidden="true" />
      <Navbar activeSection={activeSection} />
      <main id="main-content">
        <Hero scrollY={scrollY} />
        <AboutSection />
        <PortraitSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;