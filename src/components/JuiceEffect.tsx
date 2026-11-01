// Juice Effect — Originkit
"use client";

import React, { useEffect, useId, useRef, useState, useCallback } from "react";

export interface JuiceEffectProps {
  text?: string | string[];
  fontFamily?: string;
  fontWeight?: string | number;
  fontSize?: number;
  particleColor?: string;
  particleSize?: number;
  density?: number;
  speed?: number;
  hoverEnabled?: boolean;
  hoverRadius?: number;
  movementArea?: "inbounds" | "offbounds";
  gooStrength?: number;
  width?: string | number;
  height?: string | number;
  style?: React.CSSProperties;
  className?: string;
  accessibleText?: string;
}

export const JuiceEffect: React.FC<JuiceEffectProps> = ({
  text = ["Good design gets attention.", "Good digital experiences keep it."],
  fontFamily = "'Playfair Display', Georgia, serif",
  fontWeight = 600,
  fontSize: propFontSize,
  particleColor = "#000000",
  particleSize = 3.6,
  density = 55,
  speed = 2.4,
  hoverEnabled = true,
  hoverRadius = 78,
  movementArea = "inbounds",
  gooStrength = 3.2,
  width = "100%",
  height = "100%",
  style,
  className = "",
  accessibleText = "Good design gets attention. Good digital experiences keep it.",
}) => {
  const allowOffBounds = movementArea === "offbounds";
  const breakChance = 45;

  const [dims, setDims] = useState<{ W: number; H: number }>(() => {
    if (typeof window !== "undefined") {
      return { W: Math.min(840, Math.max(300, window.innerWidth - 32)), H: 140 };
    }
    return { W: 800, H: 140 };
  });
  const w = dims.W;
  const h = dims.H;

  const particleCount = Math.round(
    Math.max(10, Math.min(100, density ?? 50)) * 24
  );

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const textCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<any[]>([]);
  const mouseRef = useRef({
    x: -9999,
    y: -9999,
    prevX: -9999,
    prevY: -9999,
    speed: 0,
    active: false,
  });
  const rafRef = useRef<number | null>(null);
  const distRef = useRef<Float32Array | null>(null);
  const [fontsLoaded, setFontsLoaded] = useState(false);

  const reactId = useId().replace(/[^a-zA-Z0-9_-]/g, "-");
  const filterId = `liquid-goo-${reactId}`;

  // Font readiness check
  useEffect(() => {
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => setFontsLoaded(true));
    } else {
      setFontsLoaded(true);
    }
  }, []);

  // Measure container dimensions
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      const r = entries[0]?.contentRect;
      if (!r) return;
      const W = Math.round(r.width);
      const H = Math.round(r.height);
      if (!W || !H) return;
      setDims({ W, H });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Render text to offscreen mask canvas & compute distance transform
  useEffect(() => {
    if (!w || !h) {
      textCanvasRef.current = null;
      distRef.current = null;
      return;
    }

    const off = document.createElement("canvas");
    off.width = w;
    off.height = h;
    const oCtx = off.getContext("2d", { willReadFrequently: true });
    if (!oCtx) return;

    // Responsive font size calculation
    const lines = Array.isArray(text) ? text : [text];
    let computedFontSize =
      propFontSize || Math.min(46, Math.max(24, Math.round(w * 0.052)));

    let fontStr = `${fontWeight} ${computedFontSize}px ${fontFamily}`;
    oCtx.font = fontStr;

    // Check width of longest line and scale down on compact mobile screens if necessary
    const longestLine = lines.reduce(
      (max, l) => (oCtx.measureText(l).width > oCtx.measureText(max).width ? l : max),
      lines[0] || ""
    );
    const measuredWidth = oCtx.measureText(longestLine).width;
    if (measuredWidth > w - 16 && w > 60) {
      computedFontSize = Math.max(
        19,
        Math.floor((w - 20) / (measuredWidth / computedFontSize))
      );
      fontStr = `${fontWeight} ${computedFontSize}px ${fontFamily}`;
      oCtx.font = fontStr;
    }

    oCtx.fillStyle = "#000000";
    oCtx.textAlign = "center";
    oCtx.textBaseline = "middle";

    const lineHeight = computedFontSize * 1.24;
    const totalHeight = lines.length * lineHeight;
    const startY = (h - totalHeight) / 2 + lineHeight / 2;

    lines.forEach((lineStr, idx) => {
      oCtx.fillText(lineStr, w / 2, startY + idx * lineHeight);
    });

    textCanvasRef.current = off;

    // Compute 2-pass distance transform for smooth edge scaling
    let data: Uint8ClampedArray;
    try {
      data = oCtx.getImageData(0, 0, w, h).data;
    } catch {
      distRef.current = null;
      return;
    }

    const ALPHA_THR = 45;
    const dist = new Float32Array(w * h);
    const INF = 1e9;
    for (let i = 0; i < w * h; i++) {
      dist[i] = data[i * 4 + 3] < ALPHA_THR ? 0 : INF;
    }
    const D1 = 1;
    const D2 = 1.4142;

    for (let y = 1; y < h; y++) {
      for (let x = 1; x < w - 1; x++) {
        const i = y * w + x;
        let v = dist[i];
        if (dist[i - w] + D1 < v) v = dist[i - w] + D1;
        if (dist[i - 1] + D1 < v) v = dist[i - 1] + D1;
        if (dist[i - w - 1] + D2 < v) v = dist[i - w - 1] + D2;
        if (dist[i - w + 1] + D2 < v) v = dist[i - w + 1] + D2;
        dist[i] = v;
      }
    }

    for (let y = h - 2; y >= 0; y--) {
      for (let x = w - 2; x >= 1; x--) {
        const i = y * w + x;
        let v = dist[i];
        if (dist[i + w] + D1 < v) v = dist[i + w] + D1;
        if (dist[i + 1] + D1 < v) v = dist[i + 1] + D1;
        if (dist[i + w + 1] + D2 < v) v = dist[i + w + 1] + D2;
        if (dist[i + w - 1] + D2 < v) v = dist[i + w - 1] + D2;
        dist[i] = v;
      }
    }
    distRef.current = dist;
  }, [w, h, text, fontFamily, fontWeight, propFontSize, fontsLoaded]);

  // Particle spawning logic
  const sampleSpawnX = useCallback((): number => {
    return w * 0.12 + Math.random() * (w * 0.76);
  }, [w]);

  const spawnAtBottom = useCallback(
    (p: any) => {
      p.x = sampleSpawnX();
      p.y = h + Math.random() * (h * 0.15);
      p.vx = (Math.random() - 0.5) * 0.28;
      p.vy = -(0.85 + Math.random() * 0.35);
      p.baseSize = 0.8 + Math.random() * 0.65;
      p.jitterPhase = Math.random() * Math.PI * 2;
      p.jitterAmp = 0.015 + Math.random() * 0.035;
      p.direction = "up";
    },
    [h, sampleSpawnX]
  );

  const spawnAtTop = useCallback(
    (p: any) => {
      p.x = sampleSpawnX();
      p.y = -Math.random() * (h * 0.15);
      p.vx = (Math.random() - 0.5) * 0.28;
      p.vy = 0.85 + Math.random() * 0.35;
      p.baseSize = 0.8 + Math.random() * 0.65;
      p.jitterPhase = Math.random() * Math.PI * 2;
      p.jitterAmp = 0.015 + Math.random() * 0.035;
      p.direction = "down";
    },
    [h, sampleSpawnX]
  );

  // Initialize particles
  useEffect(() => {
    if (!w || !h) return;
    const list = [];
    for (let i = 0; i < particleCount; i++) {
      const p: any = {
        shape: 0.9 + Math.random() * 0.2,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.02,
      };

      if (i % 2 === 0) spawnAtBottom(p);
      else spawnAtTop(p);

      p.y = Math.random() * h;
      list.push(p);
    }
    particlesRef.current = list;
  }, [particleCount, w, h, spawnAtBottom, spawnAtTop]);

  // Main animation render loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !w || !h) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Check for reduced-motion preference
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const speedMul = 0.05 + Math.pow((speed - 1) / 9, 1.3) * 2.35;
    let last = performance.now();

    const drawBlob = (cx: number, cy: number, baseR: number) => {
      ctx.beginPath();
      ctx.arc(cx, cy, Math.max(0.5, baseR), 0, Math.PI * 2);
      ctx.fill();
    };

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, w, h);

      const maskCanvas = textCanvasRef.current;
      const particles = particlesRef.current;
      const mouse = mouseRef.current;

      mouse.speed *= 0.88;
      const breakProb = (breakChance / 100) * dt;
      const hovering = hoverEnabled && mouse.active && hoverRadius > 0;
      const spill: [number, number, number][] = [];

      ctx.fillStyle = particleColor;

      // Draw and update particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!prefersReduced) {
          if (p.direction === "down") {
            if (p.vy > 1.5) p.vy = 1.5;
          } else {
            if (p.vy < -1.5) p.vy = -1.5;
          }

          p.vx += Math.sin(p.jitterPhase + now * 0.0015) * p.jitterAmp;
          p.vx *= 0.96;

          if (Math.random() < breakProb) {
            p.vx += (Math.random() - 0.5) * 1.6;
            p.vy += (Math.random() - 0.5) * 0.5;
          }

          if (p.repX === undefined) p.repX = 0;
          if (p.repY === undefined) p.repY = 0;
          let inZone = false;
          if (hovering) {
            const dx = p.x - mouse.x;
            const dy = p.y - mouse.y;
            const distSq = dx * dx + dy * dy;
            const cutoff = hoverRadius;
            if (distSq > 0 && distSq < cutoff * cutoff) {
              const dist = Math.sqrt(distSq);
              const nx = dx / dist;
              const ny = dy / dist;
              const falloff = 1 - dist / cutoff;
              const push = falloff * mouse.speed * 0.06;
              p.repX += nx * push;
              p.repY += ny * push;
              const targetRepX = nx * (cutoff - dist);
              const targetRepY = ny * (cutoff - dist);
              p.repX += (targetRepX - p.repX) * 0.07;
              p.repY += (targetRepY - p.repY) * 0.07;
              inZone = true;
            }
          }
          if (!inZone) {
            p.repX *= 0.96;
            p.repY *= 0.96;
          }

          p.x += p.vx * speedMul * 60 * dt;
          p.y += p.vy * speedMul * 60 * dt;
          p.rotation += p.rotSpeed * speedMul;
        }

        const hoverOX = p.repX || 0;
        const hoverOY = p.repY || 0;

        const edgeBand = h * 0.12;
        const distFromEdge = Math.min(p.y, h - p.y);
        const vertFactor =
          distFromEdge >= edgeBand ? 1 : Math.max(0.3, distFromEdge / edgeBand);

        const distMap = distRef.current;
        let alphaFactor = 1;
        if (distMap && !allowOffBounds) {
          const ix = Math.max(0, Math.min(w - 1, Math.floor(p.x)));
          const iy = Math.max(0, Math.min(h - 1, Math.floor(p.y)));
          const d = distMap[iy * w + ix];
          const band = particleSize * 1.5;
          alphaFactor = Math.max(0.3, Math.min(1, d / band));
        }
        const sizeFactor = Math.min(vertFactor, alphaFactor);

        const margin = particleSize * 2.5;
        if (!prefersReduced) {
          if (p.direction === "down") {
            if (p.y > h + margin) spawnAtTop(p);
          } else {
            if (p.y < -margin) spawnAtBottom(p);
          }
          if (p.x < -margin) p.x = w + margin;
          if (p.x > w + margin) p.x = -margin;
        }

        const drawX = p.x + hoverOX;
        const drawY = p.y + hoverOY;
        drawBlob(drawX, drawY, particleSize * p.baseSize * sizeFactor);

        if (
          hovering &&
          !allowOffBounds &&
          (Math.abs(hoverOX) > 0.5 || Math.abs(hoverOY) > 0.5)
        ) {
          const dm = distRef.current;
          const ix = Math.max(0, Math.min(w - 1, Math.floor(p.x)));
          const iy = Math.max(0, Math.min(h - 1, Math.floor(p.y)));
          if (dm && dm[iy * w + ix] > 0) {
            spill.push([drawX, drawY, particleSize * p.baseSize * sizeFactor]);
          }
        }
      }

      // Clip particles cleanly to text letter shapes
      if (maskCanvas) {
        if (!allowOffBounds) {
          ctx.globalCompositeOperation = "destination-in";
          ctx.drawImage(maskCanvas, 0, 0);
        }

        // Draw crisp letter foundation underneath so serifs remain razor-readable
        ctx.globalCompositeOperation = "destination-over";
        ctx.drawImage(maskCanvas, 0, 0);

        ctx.globalCompositeOperation = "source-over";
      }

      // Render fluid spill droplets escaping and splashing outside on mouse hover
      if (spill.length) {
        ctx.globalCompositeOperation = "source-over";
        ctx.fillStyle = particleColor;
        for (let s = 0; s < spill.length; s++) {
          const sp = spill[s];
          ctx.beginPath();
          ctx.arc(sp[0], sp[1], sp[2], 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    };
  }, [
    w,
    h,
    speed,
    particleColor,
    particleSize,
    hoverEnabled,
    hoverRadius,
    breakChance,
    allowOffBounds,
    spawnAtBottom,
    spawnAtTop,
  ]);

  const filterActive = gooStrength > 0;
  const blur = Math.max(0.3, Math.min(particleSize * 0.35, gooStrength * 0.35));
  const matrix = `1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7`;

  // Pointer position tracking helper
  const updatePointer = (clientX: number, clientY: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const scaleX = rect.width > 0 ? w / rect.width : 1;
    const scaleY = rect.height > 0 ? h / rect.height : 1;
    const mx = (clientX - rect.left) * scaleX;
    const my = (clientY - rect.top) * scaleY;
    const m = mouseRef.current;
    if (m.prevX > -9999) {
      const ddx = mx - m.prevX;
      const ddy = my - m.prevY;
      m.speed = Math.sqrt(ddx * ddx + ddy * ddy);
    }
    m.prevX = mx;
    m.prevY = my;
    m.x = mx;
    m.y = my;
    m.active = true;
  };

  const clearPointer = () => {
    const m = mouseRef.current;
    m.active = false;
    m.x = -9999;
    m.y = -9999;
    m.prevX = -9999;
    m.prevY = -9999;
    m.speed = 0;
  };

  return (
    <div
      ref={containerRef}
      className={`relative w-full overflow-hidden select-none ${className}`}
      style={{
        width,
        height,
        ...style,
      }}
      onMouseMove={(e) => updatePointer(e.clientX, e.clientY)}
      onMouseLeave={clearPointer}
      onTouchMove={(e) => {
        if (e.touches[0]) {
          updatePointer(e.touches[0].clientX, e.touches[0].clientY);
        }
      }}
      onTouchEnd={clearPointer}
    >
      {/* Accessible text for screen readers */}
      <span className="sr-only">{accessibleText}</span>

      {/* SVG Goo / Liquid Fusion Filter */}
      <svg
        aria-hidden="true"
        style={{
          position: "absolute",
          width: 0,
          height: 0,
          pointerEvents: "none",
        }}
      >
        <defs>
          <filter id={filterId} colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceGraphic" stdDeviation={blur} result="blur" />
            <feColorMatrix in="blur" values={matrix} result="goo" />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>

      {/* Main Canvas rendering text letters through black juice particles */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          pointerEvents: "none",
          filter: filterActive ? `url(#${filterId})` : "none",
        }}
      />
    </div>
  );
};

export default JuiceEffect;
