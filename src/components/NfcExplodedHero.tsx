import React, { useEffect, useRef, useCallback } from 'react';
import {
  getNearestLoadedFrame,
  calculateAspectFit
} from '../utils/animation-scroll';

interface NfcExplodedHeroProps {
  containerRef?: React.RefObject<HTMLDivElement | null>;
}

const TOTAL_FRAMES = 151;
const FRAME_PREFIX = '/frames/frame_';
const FRAME_EXT = '.webp';
const NATIVE_WIDTH = 1440;
const NATIVE_HEIGHT = 810;

export const NfcExplodedHero: React.FC<NfcExplodedHeroProps> = ({
  containerRef
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<Map<number, HTMLImageElement>>(new Map());
  
  // Animation state refs for 60fps smooth lerp
  const targetFrameRef = useRef<number>(0);
  const currentFrameRef = useRef<number>(0);
  const animFrameIdRef = useRef<number | null>(null);

  // Draw frame to canvas with full Retina / high-DPI crispness
  const drawFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const images = imagesRef.current;
    const targetIdx = Math.max(0, Math.min(TOTAL_FRAMES - 1, Math.round(frameIndex)));
    
    // Find exact or closest available loaded frame to prevent any blank flickering
    let imgToDraw = images.get(targetIdx);
    if (!imgToDraw || !imgToDraw.complete || imgToDraw.naturalWidth === 0) {
      const loadedIndices = Array.from(images.keys());
      const nearestIdx = getNearestLoadedFrame(targetIdx, loadedIndices);
      imgToDraw = images.get(nearestIdx);
    }

    if (!imgToDraw || !imgToDraw.complete || imgToDraw.naturalWidth === 0) {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const displayWidth = canvas.clientWidth;
    const displayHeight = canvas.clientHeight;

    if (canvas.width !== Math.round(displayWidth * dpr) || canvas.height !== Math.round(displayHeight * dpr)) {
      canvas.width = Math.round(displayWidth * dpr);
      canvas.height = Math.round(displayHeight * dpr);
    }

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, displayWidth, displayHeight);

    // Fit frame cleanly inside canvas bounds
    const { drawW, drawH, offsetX, offsetY } = calculateAspectFit(
      displayWidth,
      displayHeight,
      NATIVE_WIDTH,
      NATIVE_HEIGHT,
      0
    );

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(imgToDraw, offsetX, offsetY, drawW, drawH);
    ctx.restore();
  }, []);

  // Preload frames progressively in prioritized tiers
  useEffect(() => {
    let isMounted = true;
    const images = imagesRef.current;

    const loadFrame = (index: number): Promise<HTMLImageElement> => {
      return new Promise((resolve) => {
        if (images.has(index)) {
          resolve(images.get(index)!);
          return;
        }
        const img = new Image();
        const padded = String(index).padStart(3, '0');
        img.src = `${FRAME_PREFIX}${padded}${FRAME_EXT}`;
        img.onload = () => {
          if (isMounted) {
            images.set(index, img);
          }
          resolve(img);
        };
        img.onerror = () => {
          resolve(img);
        };
      });
    };

    // Tier 1: Initial assembled frame + key milestone frames
    const tier1 = [0, Math.floor(TOTAL_FRAMES * 0.25), Math.floor(TOTAL_FRAMES * 0.5), Math.floor(TOTAL_FRAMES * 0.75), TOTAL_FRAMES - 1];
    Promise.all(tier1.map(loadFrame)).then(() => {
      if (!isMounted) return;
      drawFrame(0);

      // Tier 2: Stride of every 4th frame for instant smooth responsiveness
      const tier2: number[] = [];
      for (let i = 0; i < TOTAL_FRAMES; i += 4) {
        if (!tier1.includes(i)) tier2.push(i);
      }

      Promise.all(tier2.map(loadFrame)).then(() => {
        if (!isMounted) return;

        // Tier 3: Load all remaining intermediate frames in small network-friendly batches
        const remaining: number[] = [];
        for (let i = 0; i < TOTAL_FRAMES; i++) {
          if (!images.has(i)) remaining.push(i);
        }

        const loadRemainingChunks = async () => {
          const CHUNK = 6;
          for (let c = 0; c < remaining.length; c += CHUNK) {
            if (!isMounted) break;
            const slice = remaining.slice(c, c + CHUNK);
            await Promise.all(slice.map(loadFrame));
          }
        };
        loadRemainingChunks();
      });
    });

    return () => {
      isMounted = false;
    };
  }, [drawFrame]);

  // Smooth 60fps lerp interpolation loop
  useEffect(() => {
    let isActive = true;

    const tick = () => {
      if (!isActive) return;

      const diff = targetFrameRef.current - currentFrameRef.current;
      if (Math.abs(diff) > 0.05) {
        currentFrameRef.current += diff * 0.18;
        drawFrame(currentFrameRef.current);
      } else if (Math.abs(diff) > 0.001) {
        currentFrameRef.current = targetFrameRef.current;
        drawFrame(currentFrameRef.current);
      }

      animFrameIdRef.current = requestAnimationFrame(tick);
    };

    animFrameIdRef.current = requestAnimationFrame(tick);

    return () => {
      isActive = false;
      if (animFrameIdRef.current) {
        cancelAnimationFrame(animFrameIdRef.current);
      }
    };
  }, [drawFrame]);

  // Window scroll handler directly driving animation progression
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const onScroll = () => {
      if (prefersReducedMotion) return;

      const container = containerRef?.current || document.getElementById('hero-pin-container');
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const totalScrollDistance = container.offsetHeight - windowHeight;
      if (totalScrollDistance <= 0) return;

      const scrolled = -rect.top;
      const progress = Math.max(0, Math.min(1, scrolled / totalScrollDistance));

      targetFrameRef.current = progress * (TOTAL_FRAMES - 1);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [containerRef]);

  // Resize listener to redraw crisp frame when viewport dimensions change
  useEffect(() => {
    const handleResize = () => {
      drawFrame(currentFrameRef.current);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [drawFrame]);

  return (
    <div className="relative w-full h-[480px] sm:h-[560px] md:h-[640px] lg:h-[700px] xl:h-[760px] flex items-center justify-center select-none pointer-events-none">
      <canvas
        ref={canvasRef}
        className="w-full h-full object-contain pointer-events-none"
        aria-label="Scroll-driven 3D exploded view animation of NFC cards"
      />
    </div>
  );
};
