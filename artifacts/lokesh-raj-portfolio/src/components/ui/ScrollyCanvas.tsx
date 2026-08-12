import { useScroll, useTransform, motion } from 'framer-motion';
import { useEffect, useRef, useState, useCallback } from 'react';

export interface ScrollyCanvasProps {
  sequencePath?: string;
  totalFrames?: number;
  extension?: string;
  framePrefix?: string;
  className?: string;
}

export default function ScrollyCanvas({
  sequencePath = '/ezgif-split',
  totalFrames = 300,
  extension = 'png',
  framePrefix = 'frame_',
  className = '',
}: ScrollyCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const frameIndex = useTransform(scrollYProgress, [0, 0.95], [0, totalFrames - 1]);

  // Overlay text progress opacity mappings - ALL FADE OUT BEFORE 0.98 SO NOTHING LINGERS OVER PROJECTS
  const sec1Opacity = useTransform(scrollYProgress, [0, 0.15, 0.22], [1, 1, 0]);
  const sec1Y = useTransform(scrollYProgress, [0, 0.22], [0, -40]);

  const sec2Opacity = useTransform(scrollYProgress, [0.25, 0.35, 0.45, 0.52], [0, 1, 1, 0]);
  const sec2X = useTransform(scrollYProgress, [0.25, 0.35, 0.52], [-60, 0, -40]);

  const sec3Opacity = useTransform(scrollYProgress, [0.55, 0.64, 0.73, 0.80], [0, 1, 1, 0]);
  const sec3X = useTransform(scrollYProgress, [0.55, 0.64, 0.80], [60, 0, 40]);

  const sec4Opacity = useTransform(scrollYProgress, [0.83, 0.89, 0.94, 0.98], [0, 1, 1, 0]);
  const sec4Scale = useTransform(scrollYProgress, [0.83, 0.94], [0.92, 1]);

  // Build frame URL helper for ezgif format
  const getFrameUrl = useCallback((index: number) => {
    const padded3 = String(index).padStart(3, '0');
    const padded2 = String(index).padStart(2, '0');
    
    if (sequencePath.includes('ezgif')) {
      return `${sequencePath}/frame_${padded3}_delay-0.033s.png`;
    }
    return `${sequencePath}/${framePrefix}${padded2}.${extension}`;
  }, [sequencePath, framePrefix, extension]);

  // Preload frames effect
  useEffect(() => {
    let isMounted = true;
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 0; i < totalFrames; i++) {
      const img = new Image();
      img.src = getFrameUrl(i);
      img.onload = () => {
        if (!isMounted) return;
        loadedCount++;
        if (loadedCount >= Math.min(15, totalFrames)) {
          setImagesLoaded(true);
        }
      };
      loadedImages.push(img);
    }

    imagesRef.current = loadedImages;

    return () => {
      isMounted = false;
    };
  }, [sequencePath, totalFrames, extension, getFrameUrl]);

  // Draw frame on canvas with high quality image smoothing
  const renderFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const currentFrame = Math.min(Math.max(0, Math.floor(index)), totalFrames - 1);
    const img = imagesRef.current[currentFrame];

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    ctx.clearRect(0, 0, width, height);

    if (img && img.complete && img.naturalWidth > 0) {
      const imgWidth = img.naturalWidth;
      const imgHeight = img.naturalHeight;
      const scale = Math.max(width / imgWidth, height / imgHeight);
      const drawWidth = imgWidth * scale;
      const drawHeight = imgHeight * scale;
      const offsetX = (width - drawWidth) / 2;
      const offsetY = (height - drawHeight) / 2;

      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    } else {
      ctx.fillStyle = '#09090b';
      ctx.fillRect(0, 0, width, height);
    }
  }, [totalFrames]);

  // Synchronize canvas size and frame scrubbing with Framer Motion scroll index
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.parentElement ? canvas.parentElement.clientWidth * dpr : window.innerWidth * dpr;
      canvas.height = canvas.parentElement ? canvas.parentElement.clientHeight * dpr : window.innerHeight * dpr;
      renderFrame(frameIndex.get());
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const unsubscribe = frameIndex.on('change', (latest) => {
      renderFrame(latest);
    });

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      unsubscribe();
    };
  }, [frameIndex, renderFrame]);

  return (
    <div ref={containerRef} className={`relative h-[450vh] w-full bg-[#09090b] ${className}`.trim()}>
      {/* Sticky Canvas Container */}
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden px-4 py-6">
        {/* Ambient Dark Glow */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(215,255,96,0.05)_0%,transparent_70%)]" />

        {/* Crisp Framed Stage for High-Density 800x450 Animation Sharpness */}
        <div className="relative mx-auto flex h-[82vh] w-[94vw] max-w-[1280px] items-center justify-center overflow-hidden rounded-[2.5rem] border border-white/15 bg-[#09090b] shadow-[0_25px_100px_rgba(0,0,0,0.95)]">
          <canvas
            ref={canvasRef}
            className="h-full w-full object-cover"
            style={{ imageRendering: '-webkit-optimize-contrast' }}
          />

          {/* Dark Scrim overlay inside frame */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_25%,rgba(9,9,11,0.75)_100%)]" />
        </div>

        {/* Parallax Overlay Text Sections */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-6">
          {/* Section 1: Hero Identity (0% - 22%) */}
          <motion.div
            style={{ opacity: sec1Opacity, y: sec1Y }}
            className="flex flex-col items-center text-center max-w-2xl backdrop-blur-xl bg-black/65 border border-white/15 p-8 rounded-3xl shadow-2xl"
          >
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#d7ff60] mb-3">
              Portfolio Scrollytelling
            </span>
            <h2 className="font-display text-4xl italic text-[#f4f2eb] md:text-6xl tracking-tight">
              Lokesh Raj<span className="text-[#d7ff60]">.</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#f4f2eb]/85 md:text-base">
              CTS Intern pivoting into AI Engineering &amp; Autonomous Agentic Systems.
            </p>
          </motion.div>

          {/* Section 2: Backend Architecture (25% - 52%) */}
          <motion.div
            style={{ opacity: sec2Opacity, x: sec2X }}
            className="absolute left-6 md:left-24 max-w-md backdrop-blur-xl bg-black/70 border border-white/15 p-7 rounded-3xl text-left shadow-2xl"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#d7ff60]">
              01 / Architecture
            </span>
            <h3 className="mt-2 font-display text-3xl text-[#f4f2eb] md:text-4xl leading-tight">
              High-Performance<br />FastAPI &amp; PostgreSQL
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-[#f4f2eb]/80 md:text-sm">
              Engineering robust backend microservices, optimized query pipelines, and Docker containerized systems built for real-world scale.
            </p>
          </motion.div>

          {/* Section 3: AI & LLM Focus (55% - 80%) */}
          <motion.div
            style={{ opacity: sec3Opacity, x: sec3X }}
            className="absolute right-6 md:right-24 max-w-md backdrop-blur-xl bg-black/70 border border-white/15 p-7 rounded-3xl text-right shadow-2xl"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#d7ff60]">
              02 / Artificial Intelligence
            </span>
            <h3 className="mt-2 font-display text-3xl text-[#f4f2eb] md:text-4xl leading-tight">
              Autonomous LLM Agents<br />&amp; RAG Pipelines
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-[#f4f2eb]/80 md:text-sm">
              Mastering LangChain, Vector Databases, Prompt Engineering, and multi-agent coordination frameworks to automate complex workflows.
            </p>
          </motion.div>

          {/* Section 4: Mission & Vision (83% - 98%) -> Fades OUT completely before 0.98 */}
          <motion.div
            style={{ opacity: sec4Opacity, scale: sec4Scale }}
            className="flex flex-col items-center text-center max-w-xl backdrop-blur-2xl bg-black/80 border border-[#d7ff60]/35 p-8 rounded-3xl shadow-[0_0_60px_rgba(215,255,96,0.2)]"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#d7ff60] mb-2">
              03 / Vision
            </span>
            <h3 className="font-display text-3xl italic text-[#f4f2eb] md:text-5xl">
              From servers &amp; schemas<br /><em className="text-[#d7ff60]">to models &amp; agents.</em>
            </h3>
            <p className="mt-4 text-xs leading-relaxed text-[#f4f2eb]/85 md:text-sm">
              Combining foundational backend discipline with cutting-edge AI engineering to build the next generation of intelligent software.
            </p>
          </motion.div>
        </div>

        {/* Scroll Progress Indicator */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-3 font-mono text-[10px] uppercase tracking-widest text-[#f4f2eb]/50">
          <span>Scrubbing 300 Frames</span>
          <div className="h-1 w-24 rounded-full bg-white/10 overflow-hidden">
            <motion.div
              style={{ scaleX: scrollYProgress, transformOrigin: 'left center' }}
              className="h-full w-full bg-[#d7ff60]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
