import React, { useEffect, useRef } from 'react';

interface PulseRipple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  speed: number;
  alpha: number;
  maxAlpha: number;
}

export const NfcWaveCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = 0;
    let height = 0;
    let time = 0;
    let isVisible = true;

    // Track active concentric pulse ripples
    const ripples: PulseRipple[] = [];
    let lastAutoPulse = 0;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Handle canvas dimensions with device pixel ratio for retina crispness
    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.offsetWidth;
      height = parent.offsetHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    // Pause rendering when section is scrolled out of view
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    // Spawn a pulse ripple from the estimated phone tap position
    const spawnPulse = (customX?: number, customY?: number) => {
      // If no custom coordinates provided, originate near the video area (right side on desktop, center on mobile)
      const isDesktop = width >= 1024;
      const originX = customX !== undefined ? customX : isDesktop ? width * 0.72 : width * 0.5;
      const originY = customY !== undefined ? customY : height * 0.52;

      ripples.push({
        x: originX,
        y: originY,
        radius: 12,
        maxRadius: Math.max(width, height) * 1.1,
        speed: 1.8 + Math.random() * 0.4,
        alpha: 0.35,
        maxAlpha: 0.35,
      });

      // Keep ripple array bounded
      if (ripples.length > 8) {
        ripples.shift();
      }
    };

    // Spawn initial ripple
    spawnPulse();

    // Mouse movement spawns gentle local wake ripples
    const onMouseMove = (e: MouseEvent) => {
      if (Math.random() > 0.85) {
        const rect = canvas.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;
        if (mx >= 0 && mx <= width && my >= 0 && my <= height) {
          ripples.push({
            x: mx,
            y: my,
            radius: 8,
            maxRadius: 180,
            speed: 2.2,
            alpha: 0.22,
            maxAlpha: 0.22,
          });
        }
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });

    // Main animation loop
    let lastTimestamp = performance.now();

    const render = (timestamp: number) => {
      animId = requestAnimationFrame(render);
      if (!isVisible) return;

      const dt = Math.min((timestamp - lastTimestamp) / 1000, 0.1);
      lastTimestamp = timestamp;

      if (!prefersReducedMotion) {
        time += dt * 0.85;
      }

      // Automatically spawn concentric wave pulse every ~3.2 seconds matching the NFC video tap cadence
      if (timestamp - lastAutoPulse > 3200) {
        lastAutoPulse = timestamp;
        spawnPulse();
      }

      ctx.clearRect(0, 0, width, height);

      // 1. Draw Multi-Layer Undulating Sine / Fluid Wave Bands
      // These create the liquid organic surface movement matching the video
      const waveLayers = [
        {
          colorA: 'rgba(240, 237, 229, 0.48)', // Soft light highlight
          colorB: 'rgba(219, 216, 205, 0.0)',
          freqX: 0.0022,
          freqY: 0.0035,
          speed: 0.9,
          amp: 36,
          yOffsetRatio: 0.28,
        },
        {
          colorA: 'rgba(206, 202, 190, 0.42)', // Soft ambient shadow wave
          colorB: 'rgba(219, 216, 205, 0.0)',
          freqX: 0.0018,
          freqY: 0.0028,
          speed: -0.75,
          amp: 44,
          yOffsetRatio: 0.52,
        },
        {
          colorA: 'rgba(244, 241, 234, 0.38)', // Gentle surface glow
          colorB: 'rgba(219, 216, 205, 0.0)',
          freqX: 0.0031,
          freqY: 0.0021,
          speed: 1.1,
          amp: 32,
          yOffsetRatio: 0.74,
        },
      ];

      for (const layer of waveLayers) {
        const baseY = height * layer.yOffsetRatio;
        ctx.beginPath();
        ctx.moveTo(0, height);

        for (let x = 0; x <= width; x += 16) {
          const wave1 = Math.sin(x * layer.freqX + time * layer.speed) * layer.amp;
          const wave2 = Math.cos(x * layer.freqX * 1.5 - time * layer.speed * 0.7) * (layer.amp * 0.45);
          const y = baseY + wave1 + wave2;

          if (x === 0) {
            ctx.lineTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        ctx.lineTo(width, height);
        ctx.closePath();

        const grad = ctx.createLinearGradient(0, baseY - layer.amp, 0, height);
        grad.addColorStop(0, layer.colorA);
        grad.addColorStop(1, layer.colorB);
        ctx.fillStyle = grad;
        ctx.fill();
      }

      // 2. Draw Concentric Circular NFC Radio Waves / Surface Ripples
      // Matching the ripples emanating from the video's card tap
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rip = ripples[i];
        rip.radius += rip.speed;

        const progress = rip.radius / rip.maxRadius;
        rip.alpha = rip.maxAlpha * (1 - progress);

        if (rip.alpha <= 0.01 || rip.radius >= rip.maxRadius) {
          ripples.splice(i, 1);
          continue;
        }

        // Concentric soft dual-crest ring
        ctx.save();
        ctx.lineWidth = Math.max(1.5, 3.5 * (1 - progress));

        // Light crest
        ctx.strokeStyle = `rgba(246, 243, 235, ${rip.alpha * 0.75})`;
        ctx.beginPath();
        ctx.arc(rip.x, rip.y, rip.radius, 0, Math.PI * 2);
        ctx.stroke();

        // Secondary subtle inner refraction ring
        if (rip.radius > 25) {
          ctx.lineWidth = Math.max(1, 2 * (1 - progress));
          ctx.strokeStyle = `rgba(195, 190, 178, ${rip.alpha * 0.45})`;
          ctx.beginPath();
          ctx.arc(rip.x, rip.y, Math.max(0, rip.radius - 12), 0, Math.PI * 2);
          ctx.stroke();
        }

        ctx.restore();
      }
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-[1]"
      aria-hidden="true"
    />
  );
};

export default NfcWaveCanvas;
