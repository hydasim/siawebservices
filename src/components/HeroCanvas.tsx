import React, { useEffect, useRef } from 'react';

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  opacity: number;
}

export const HeroCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = 0;
    let height = 0;
    const mouse = { x: -1000, y: -1000, targetX: -1000, targetY: -1000 };
    const ripples: Ripple[] = [];
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = canvas.width = parent.offsetWidth;
      height = canvas.height = parent.offsetHeight;
    };

    resize();
    window.addEventListener('resize', resize);

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.targetX = e.clientX - rect.left;
      mouse.targetY = e.clientY - rect.top;
    };

    const onClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        ripples.push({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          radius: 0,
          maxRadius: 180,
          opacity: 0.45
        });
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('click', onClick);

    let time = 0;
    const numLines = 14;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth mouse follow interpolation
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;

      if (!prefersReducedMotion) {
        time += 0.008;
      }

      ctx.lineWidth = 1;
      ctx.strokeStyle = '#D5D3CB'; // Light stone contour

      // Update ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += 2.2;
        r.opacity *= 0.96;
        if (r.radius > r.maxRadius || r.opacity < 0.01) {
          ripples.splice(i, 1);
        }
      }

      for (let i = 0; i < numLines; i++) {
        ctx.beginPath();
        const baseOffset = (height / (numLines + 1)) * (i + 1);

        for (let x = 0; x <= width; x += 15) {
          // Ambient sine displacement
          let wave = Math.sin(x * 0.003 + time + i * 0.4) * 14;
          wave += Math.cos(x * 0.007 - time * 0.8 + i) * 6;

          // Mouse elastic displacement
          const dx = x - mouse.x;
          const dy = baseOffset - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 260) {
            const factor = Math.cos((dist / 260) * (Math.PI / 2));
            wave += factor * 35 * Math.sin(time * 3 + i);
          }

          // Ripple displacements
          for (let k = 0; k < ripples.length; k++) {
            const rip = ripples[k];
            const rDist = Math.hypot(x - rip.x, baseOffset - rip.y);
            const diff = Math.abs(rDist - rip.radius);
            if (diff < 30) {
              const rFactor = (1 - diff / 30) * rip.opacity;
              wave += Math.sin(diff * 0.2) * 18 * rFactor;
            }
          }

          const y = baseOffset + wave;
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
      }

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('click', onClick);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-auto z-0 opacity-70"
      aria-hidden="true"
      data-testid="hero-wave-canvas"
    />
  );
};
