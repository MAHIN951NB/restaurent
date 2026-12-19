import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';

const FRAME_COUNT = 40;

const getFrameSrc = (index) => {
  const frameNumber = String(index + 1).padStart(3, '0');
  return `/Sequence/ezgif-frame-${frameNumber}_upscaled.png`;
};

const computeContainRect = (imgW, imgH, viewW, viewH) => {
  const imgRatio = imgW / imgH;
  const viewRatio = viewW / viewH;

  if (viewRatio > imgRatio) {
    const drawHeight = viewH;
    const drawWidth = viewH * imgRatio;
    return {
      offsetX: (viewW - drawWidth) / 2,
      offsetY: 0,
      drawWidth,
      drawHeight,
    };
  }

  const drawWidth = viewW;
  const drawHeight = viewW / imgRatio;
  return {
    offsetX: 0,
    offsetY: (viewH - drawHeight) / 2,
    drawWidth,
    drawHeight,
  };
};

const paintStaticFeatherOverlay = (ctx, viewW, viewH, rect) => {
  ctx.clearRect(0, 0, viewW, viewH);
  const { offsetX: x, offsetY: y, drawWidth: w, drawHeight: h } = rect;
  if (w <= 0 || h <= 0) return;

  const featherY = Math.max(24, h * 0.14);
  const featherX = Math.max(20, w * 0.08);
  const edges = [
    [0, y, 0, y + featherY, '#050505', 'rgba(5, 5, 5, 0)', x, y, w, featherY],
    [0, y + h - featherY, 0, y + h, 'rgba(5, 5, 5, 0)', '#050505', x, y + h - featherY, w, featherY],
    [x, 0, x + featherX, 0, '#050505', 'rgba(5, 5, 5, 0)', x, y, featherX, h],
    [x + w - featherX, 0, x + w, 0, 'rgba(5, 5, 5, 0)', '#050505', x + w - featherX, y, featherX, h],
  ];

  for (const [x0, y0, x1, y1, startColor, endColor, rx, ry, rw, rh] of edges) {
    const grad = ctx.createLinearGradient(x0, y0, x1, y1);
    grad.addColorStop(0, startColor);
    grad.addColorStop(1, endColor);
    ctx.fillStyle = grad;
    ctx.fillRect(rx, ry, rw, rh);
  }
};

const STORY_BEATS = [
  {
    id: 'beat-a',
    range: [0.0, 0.2],
    align: 'center',
    eyebrow: 'YUMMY ATELIER · EDITION NO. 01',
    title: 'Velvet Noir.',
    subtitle:
      'Obsidian cocoa, cold-churned cream, and midnight indulgence sculpted in a single glass.',
    isHero: true,
  },
  {
    id: 'beat-b',
    range: [0.25, 0.45],
    align: 'left',
    eyebrow: '01 / TEXTURE & TEMPERATURE',
    title: 'Sub-Zero Silk.',
    subtitle:
      'Belgian 70% dark ganache meets frosty Madagascar vanilla mist—suspended mid-pour for a weightless first sip.',
    isHero: false,
  },
  {
    id: 'beat-c',
    range: [0.5, 0.7],
    align: 'right',
    eyebrow: '02 / ARTISAN ARCHITECTURE',
    title: 'Crowned in Crunch.',
    subtitle:
      'Hand-glazed brioche donut, roasted wafer rolls, and crisp dark cacao cookies balanced atop chilled fluted glass.',
    isHero: false,
  },
  {
    id: 'beat-d',
    range: [0.75, 0.95],
    align: 'center',
    eyebrow: '03 / LIMITED NIGHTLY POUR',
    title: 'Taste the Pour.',
    subtitle:
      'Crafted fresh to order every evening. Step inside our midnight tasting bar.',
    isHero: true,
    hasCta: true,
  },
];

const StoryBeat = ({ beat, progress, onExploreClick }) => {
  const [start, end] = beat.range;
  const span = end - start;
  const fade = span * 0.1;

  const opacityInput =
    start === 0
      ? [0, 0.001, end - fade, end]
      : [start, start + fade, end - fade, end];
  const opacityOutput = start === 0 ? [1, 1, 1, 0] : [0, 1, 1, 0];

  const yInput =
    start === 0
      ? [0, 0.001, end - fade, end]
      : [start, start + fade, end - fade, end];
  const yOutput = start === 0 ? [0, 0, 0, -20] : [20, 0, 0, -20];

  const opacity = useTransform(progress, opacityInput, opacityOutput);
  const y = useTransform(progress, yInput, yOutput);
  const pointerEvents = useTransform(progress, (v) =>
    beat.hasCta && v >= start + fade * 0.5 && v <= end - fade * 0.5 ? 'auto' : 'none'
  );

  const alignmentClasses =
    beat.align === 'left'
      ? 'items-start text-left mr-auto max-w-md lg:max-w-lg'
      : beat.align === 'right'
        ? 'items-end text-right ml-auto max-w-md lg:max-w-lg'
        : 'items-center text-center mx-auto max-w-2xl';

  const titleClasses = beat.isHero
    ? 'text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-semibold tracking-tight leading-[0.94] text-white/90'
    : 'text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-semibold tracking-tight leading-[0.98] text-white/90';

  return (
    <motion.div
      style={{ opacity, y, pointerEvents, willChange: 'transform, opacity' }}
      className="pointer-events-none absolute inset-0 z-20 flex items-center px-6 sm:px-10 lg:px-16"
    >
      <div
        className={`relative flex w-full flex-col ${alignmentClasses} ${
          beat.align === 'center'
            ? 'rounded-3xl px-6 py-8 sm:px-10 sm:py-10'
            : ''
        }`}
        style={
          beat.align === 'center'
            ? {
                background:
                  'radial-gradient(closest-side, rgba(5, 5, 5, 0.82) 0%, rgba(5, 5, 5, 0.52) 65%, rgba(5, 5, 5, 0) 100%)',
              }
            : undefined
        }
      >
        <span className="mb-4 inline-flex items-center gap-2 whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.18em] text-white/75 sm:text-[11px] sm:tracking-[0.28em]">
          <span className="h-px w-5 bg-white/40 sm:w-6" />
          {beat.eyebrow}
        </span>

        <h2
          className={titleClasses}
          style={{ textShadow: '0 12px 48px rgba(5, 5, 5, 0.92)' }}
        >
          {beat.title}
        </h2>

        <p
          className="mt-5 max-w-md text-sm font-light leading-relaxed tracking-tight text-white/75 sm:text-base md:text-lg"
          style={{ textShadow: '0 6px 28px rgba(5, 5, 5, 0.95)' }}
        >
          {beat.subtitle}
        </p>

        {beat.hasCta && (
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onExploreClick}
              className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-white/20 bg-white/90 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#050505] transition-all duration-300 hover:bg-white hover:shadow-[0_0_40px_rgba(255,255,255,0.25)]"
            >
              Explore the Tasting
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
};

const Banner = () => {
  const containerRef = useRef(null);
  const stickyRef = useRef(null);
  const canvasRef = useRef(null);
  const vignetteCanvasRef = useRef(null);
  const ctxRef = useRef(null);
  const framesRef = useRef([]);
  const frameSizeRef = useRef({ width: 2560, height: 1440 });
  const drawRectRef = useRef({ offsetX: 0, offsetY: 0, drawWidth: 0, drawHeight: 0 });
  const viewportRef = useRef({ width: 0, height: 0, dpr: 1 });
  const exactFrameRef = useRef(0);
  const lastQuantizedFrameRef = useRef(-1);
  const resizeRafRef = useRef(null);

  const [loadedCount, setLoadedCount] = useState(0);
  const [isReady, setIsReady] = useState(false);

  const loadProgress = useMemo(
    () => Math.round((loadedCount / FRAME_COUNT) * 100),
    [loadedCount]
  );

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Soft, fluid luxury inertia without harsh frame snaps
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 75,
    damping: 26,
    mass: 0.75,
    restDelta: 0.0004,
  });

  const scrollIndicatorOpacity = useTransform(smoothProgress, [0, 0.1], [1, 0]);
  const scrollIndicatorY = useTransform(smoothProgress, [0, 0.1], [0, 14]);
  const progressBarScaleX = useTransform(smoothProgress, [0, 1], [0, 1]);

  const drawFrame = useCallback((exactFrame, force = false) => {
    const ctx = ctxRef.current;
    const frames = framesRef.current;
    if (!ctx || frames.length === 0) return;

    const clampedFrame = Math.min(FRAME_COUNT - 1, Math.max(0, exactFrame));
    const quantized = Math.round(clampedFrame * 100);
    if (!force && lastQuantizedFrameRef.current === quantized) {
      return;
    }

    const baseIndex = Math.floor(clampedFrame);
    const nextIndex = Math.min(FRAME_COUNT - 1, baseIndex + 1);
    const blend = clampedFrame - baseIndex;

    const baseFrame = frames[baseIndex];
    if (!baseFrame) return;

    const { width, height } = viewportRef.current;
    const { offsetX, offsetY, drawWidth, drawHeight } = drawRectRef.current;
    if (width === 0 || height === 0 || drawWidth === 0 || drawHeight === 0) {
      return;
    }

    // baseFrame at globalAlpha = 1 overwrites the image rect; letterboxes remain #050505 from syncCanvasSize.
    ctx.globalAlpha = 1;
    ctx.drawImage(baseFrame, offsetX, offsetY, drawWidth, drawHeight);

    // Optical sub-frame cross-dissolve eliminates steppiness across the 40-frame sequence
    if (blend > 0.01 && nextIndex !== baseIndex) {
      const nextFrame = frames[nextIndex];
      if (nextFrame) {
        ctx.globalAlpha = blend;
        ctx.drawImage(nextFrame, offsetX, offsetY, drawWidth, drawHeight);
        ctx.globalAlpha = 1;
      }
    }

    lastQuantizedFrameRef.current = quantized;
  }, []);

  const syncCanvasSize = useCallback(() => {
    const canvas = canvasRef.current;
    const vignetteCanvas = vignetteCanvasRef.current;
    const sticky = stickyRef.current;
    if (!canvas || !sticky) return;

    const width = sticky.clientWidth;
    const height = sticky.clientHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    viewportRef.current = { width, height, dpr };

    const backingW = Math.max(1, Math.floor(width * dpr));
    const backingH = Math.max(1, Math.floor(height * dpr));

    canvas.width = backingW;
    canvas.height = backingH;

    const ctx = canvas.getContext('2d', { alpha: false, desynchronized: true });
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'medium';
    ctx.fillStyle = '#050505';
    ctx.fillRect(0, 0, width, height);
    ctxRef.current = ctx;

    const { width: imgW, height: imgH } = frameSizeRef.current;
    const rect = computeContainRect(imgW, imgH, width, height);
    drawRectRef.current = rect;

    // Pre-paint static edge feather once per resize instead of every scroll frame
    if (vignetteCanvas) {
      vignetteCanvas.width = backingW;
      vignetteCanvas.height = backingH;
      const vCtx = vignetteCanvas.getContext('2d');
      if (vCtx) {
        vCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        paintStaticFeatherOverlay(vCtx, width, height, rect);
      }
    }

    drawFrame(exactFrameRef.current, true);
  }, [drawFrame]);

  // Preload and decode all sequence frames into GPU-ready ImageBitmaps off the main thread.
  useEffect(() => {
    let isCancelled = false;
    const loadedFrames = new Array(FRAME_COUNT).fill(null);
    const activeImages = new Array(FRAME_COUNT).fill(null);
    let completed = 0;

    const finalize = () => {
      if (isCancelled) return;
      completed += 1;
      setLoadedCount(completed);
      if (completed >= FRAME_COUNT) {
        framesRef.current = loadedFrames;
        setIsReady(true);
      }
    };

    for (let i = 0; i < FRAME_COUNT; i += 1) {
      const img = new Image();
      img.decoding = 'async';
      activeImages[i] = img;

      img.onload = async () => {
        if (isCancelled) return;
        if (i === 0 && img.naturalWidth > 0) {
          frameSizeRef.current = {
            width: img.naturalWidth,
            height: img.naturalHeight,
          };
        }

        if (typeof createImageBitmap === 'function') {
          try {
            const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
            const targetMaxW = Math.min(
              img.naturalWidth,
              Math.max(1600, Math.round(window.screen.width * dpr))
            );
            const resizeOptions =
              targetMaxW < img.naturalWidth
                ? {
                    resizeWidth: targetMaxW,
                    resizeHeight: Math.round(
                      (img.naturalHeight / img.naturalWidth) * targetMaxW
                    ),
                    resizeQuality: 'high',
                  }
                : undefined;

            const bitmap = resizeOptions
              ? await createImageBitmap(img, resizeOptions)
              : await createImageBitmap(img);
            if (isCancelled) {
              bitmap.close?.();
              return;
            }
            loadedFrames[i] = bitmap;
          } catch {
            loadedFrames[i] = img;
          }
        } else {
          loadedFrames[i] = img;
        }
        finalize();
      };

      img.onerror = () => {
        finalize();
      };

      img.src = getFrameSrc(i);
    }

    return () => {
      isCancelled = true;
      activeImages.forEach((img) => {
        if (img) {
          img.onload = null;
          img.onerror = null;
        }
      });
      loadedFrames.forEach((frame) => {
        if (frame && typeof frame.close === 'function') {
          frame.close();
        }
      });
      framesRef.current = [];
    };
  }, []);

  // Initialize canvas sizing, resize observers, and safe unmount cleanup.
  useEffect(() => {
    const canvas = canvasRef.current;
    const vignetteCanvas = vignetteCanvasRef.current;
    syncCanvasSize();

    const handleResize = () => {
      if (resizeRafRef.current !== null) {
        cancelAnimationFrame(resizeRafRef.current);
      }
      resizeRafRef.current = requestAnimationFrame(() => {
        syncCanvasSize();
        resizeRafRef.current = null;
      });
    };

    window.addEventListener('resize', handleResize, { passive: true });

    let resizeObserver = null;
    if (typeof ResizeObserver !== 'undefined' && stickyRef.current) {
      resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(stickyRef.current);
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
      if (resizeRafRef.current !== null) {
        cancelAnimationFrame(resizeRafRef.current);
        resizeRafRef.current = null;
      }
      if (ctxRef.current && canvas) {
        ctxRef.current.clearRect(0, 0, canvas.width, canvas.height);
        canvas.width = 0;
        canvas.height = 0;
      }
      if (vignetteCanvas) {
        vignetteCanvas.width = 0;
        vignetteCanvas.height = 0;
      }
      ctxRef.current = null;
    };
  }, [syncCanvasSize]);

  // Paint initial frame as soon as preloading finishes.
  useEffect(() => {
    if (isReady) {
      syncCanvasSize();
      drawFrame(exactFrameRef.current, true);
    }
  }, [isReady, syncCanvasSize, drawFrame]);

  // Draw directly inside Framer Motion's synchronized RAF tick for zero extra frame lag.
  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    if (!isReady) return;

    const clamped = Math.min(1, Math.max(0, latest));
    const exactFrame = clamped * (FRAME_COUNT - 1);
    exactFrameRef.current = exactFrame;
    drawFrame(exactFrame);
  });

  const handleExploreClick = () => {
    const target = document.getElementById('signature-tasting');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    if (containerRef.current) {
      const nextTop =
        containerRef.current.offsetTop + containerRef.current.offsetHeight;
      window.scrollTo({ top: nextTop, behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={containerRef}
      aria-label="Velvet Noir Scrollytelling Experience"
      className="relative -z-10 h-[400vh] w-full bg-[#050505]"
    >
      {/* Preloading Experience Overlay */}
      <AnimatePresence>
        {!isReady && (
          <motion.div
            key="sequence-loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-[#050505] px-6"
          >
            <div className="relative flex h-16 w-16 items-center justify-center">
              <div className="absolute inset-0 rounded-full border border-white/10" />
              <div className="h-16 w-16 animate-spin rounded-full border-2 border-transparent border-t-white/80" />
              <span className="text-[11px] font-medium tabular-nums tracking-wider text-white/80">
                {loadProgress}%
              </span>
            </div>

            <p className="mt-6 text-xs font-medium uppercase tracking-[0.3em] text-white/60">
              Preparing Velvet Noir
            </p>

            <div className="mt-4 h-[2px] w-56 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full bg-white/85"
                initial={{ width: '0%' }}
                animate={{ width: `${loadProgress}%` }}
                transition={{ ease: 'easeOut', duration: 0.2 }}
              />
            </div>

            <p className="mt-3 text-[11px] tabular-nums tracking-widest text-white/40">
              {loadedCount} / {FRAME_COUNT} FRAMES
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sticky Full-Viewport Canvas Stage */}
      <div
        ref={stickyRef}
        className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden bg-[#050505]"
        style={{ transform: 'translateZ(0)' }}
      >
        <canvas
          ref={canvasRef}
          className="block h-full w-full will-change-transform"
          aria-hidden="true"
        />

        {/* Static Edge-Feather Canvas Overlay (painted only on resize) */}
        <canvas
          ref={vignetteCanvasRef}
          className="pointer-events-none absolute inset-0 z-10 block h-full w-full"
          aria-hidden="true"
        />

        {/* Seamless #050505 Edge Blending Vignette */}
        <div className="sequence-void-vignette pointer-events-none absolute inset-0 z-10" />

        {/* Subtle Dark Contrast Scrim for Crisp Typography */}
        <div
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(5,5,5,0.18) 0%, rgba(5,5,5,0.45) 100%)',
          }}
        />

        {/* Scrollytelling Narrative Beats */}
        {STORY_BEATS.map((beat) => (
          <StoryBeat
            key={beat.id}
            beat={beat}
            progress={smoothProgress}
            onExploreClick={handleExploreClick}
          />
        ))}

        {/* Scroll to Explore Indicator (0% -> 10%) */}
        <motion.div
          style={{ opacity: scrollIndicatorOpacity, y: scrollIndicatorY }}
          className="pointer-events-none absolute bottom-10 left-1/2 z-30 flex -translate-x-1/2 flex-col items-center gap-3"
        >
          <span className="text-[10px] font-medium uppercase tracking-[0.34em] text-white/60">
            Scroll to Explore
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="flex h-8 w-5 items-start justify-center rounded-full border border-white/25 p-1"
          >
            <ArrowDown className="h-3 w-3 text-white/70" />
          </motion.div>
        </motion.div>

        {/* Minimal Bottom Scroll Progress Hairline */}
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-30 h-[2px] bg-white/5">
          <motion.div
            style={{ scaleX: progressBarScaleX, transformOrigin: 'left' }}
            className="h-full w-full bg-white/40"
          />
        </div>
      </div>
    </section>
  );
};

export default Banner;
