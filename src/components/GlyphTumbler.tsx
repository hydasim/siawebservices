"use client";

import { motion, useMotionValue, type Transition } from "motion/react";
import React, { useEffect, useMemo, useRef, useState } from "react";

const PERSPECTIVE_RATIO = 4;
const PROBE = 100;
const FALLBACK_INK: Ink = { hRatio: 0.72, wRatio: 0.6, dxRatio: 0, dyRatio: 0.01 };
const DRAG_DEG_PER_PX = 0.07;
const PITCH_LIMIT = 85;
const RING = 4;
const FACE_COUNT = 6;

const DEFAULT_FONT: React.CSSProperties = {
  fontFamily: "'Playfair Display', 'Arial Black', Impact, Inter, sans-serif",
  fontWeight: 900,
};

const DEFAULT_GLYPH_COLOR = "#090a08";

export interface GlyphTumblerFace {
  fill: string;
  edge: string;
  edgeWidth: number;
  radius: number;
  inset: number;
}

const DEFAULT_FACE: GlyphTumblerFace = {
  fill: "#ffffff",
  edge: "#c5c7c1",
  edgeWidth: 1,
  radius: 1,
  inset: 1,
};

export interface GlyphItem {
  text?: string;
  color?: string;
}

// Default FAQ & Studio themed glyphs
const DEFAULT_GLYPHS: GlyphItem[] = [
  { text: "F", color: "#090a08" },
  { text: "A", color: "#5b6146" },
  { text: "Q", color: "#090a08" },
  { text: "?", color: "#5b6146" },
  { text: "S", color: "#090a08" },
  { text: "I", color: "#5b6146" },
];

function textOf(item: GlyphItem | string): string {
  return typeof item === "string" ? item : item?.text ?? "";
}

function colorOf(item: GlyphItem | string): string {
  return typeof item === "string"
    ? DEFAULT_GLYPH_COLOR
    : item?.color ?? DEFAULT_GLYPH_COLOR;
}

type Axis = "x" | "y";
type DirKey = "px" | "nx" | "py" | "ny" | "pz" | "nz";
type Matrix = number[][];

interface Sticker {
  face: number;
  row: number;
  col: number;
}

interface Cubie {
  id: string;
  pos: [number, number, number];
  orient: Matrix;
  stickers: Partial<Record<DirKey, Sticker>>;
}

interface Move {
  axis: Axis;
  layer: number;
  dir: 1 | -1;
}

interface Ink {
  hRatio: number;
  wRatio: number;
  dxRatio: number;
  dyRatio: number;
}

const ROT: Record<Axis, Matrix> = {
  x: [
    [1, 0, 0],
    [0, 0, -1],
    [0, 1, 0],
  ],
  y: [
    [0, 0, 1],
    [0, 1, 0],
    [-1, 0, 0],
  ],
};

const FACE_DIRS: { dir: DirKey; place: (h: number) => string }[] = [
  { dir: "pz", place: (h) => `translateZ(${h}px)` },
  { dir: "nz", place: (h) => `rotateY(180deg) translateZ(${h}px)` },
  { dir: "px", place: (h) => `rotateY(90deg) translateZ(${h}px)` },
  { dir: "nx", place: (h) => `rotateY(-90deg) translateZ(${h}px)` },
  { dir: "ny", place: (h) => `rotateX(90deg) translateZ(${h}px)` },
  { dir: "py", place: (h) => `rotateX(-90deg) translateZ(${h}px)` },
];

function transpose(m: Matrix): Matrix {
  return [
    [m[0][0], m[1][0], m[2][0]],
    [m[0][1], m[1][1], m[2][1]],
    [m[0][2], m[1][2], m[2][2]],
  ];
}

function multiply(a: Matrix, b: Matrix): Matrix {
  const out: Matrix = [
    [0, 0, 0],
    [0, 0, 0],
    [0, 0, 0],
  ];
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      out[r][c] =
        a[r][0] * b[0][c] + a[r][1] * b[1][c] + a[r][2] * b[2][c];
    }
  }
  return out;
}

function apply(m: Matrix, v: number[]): number[] {
  return [
    m[0][0] * v[0] + m[0][1] * v[1] + m[0][2] * v[2],
    m[1][0] * v[0] + m[1][1] * v[1] + m[1][2] * v[2],
    m[2][0] * v[0] + m[2][1] * v[1] + m[2][2] * v[2],
  ];
}

function matrix3d(m: Matrix): string {
  const v = [
    m[0][0], m[1][0], m[2][0], 0,
    m[0][1], m[1][1], m[2][1], 0,
    m[0][2], m[1][2], m[2][2], 0,
    0, 0, 0, 1,
  ];
  return `matrix3d(${v.join(", ")})`;
}

function stickerAt(
  dir: DirKey,
  i: number,
  j: number,
  k: number,
  n: number
): Sticker | null {
  const last = n - 1;
  switch (dir) {
    case "pz":
      return k === last ? { face: 0, row: j, col: i } : null;
    case "px":
      return i === last ? { face: 1, row: j, col: last - k } : null;
    case "nz":
      return k === 0 ? { face: 2, row: j, col: last - i } : null;
    case "nx":
      return i === 0 ? { face: 3, row: j, col: k } : null;
    case "ny":
      return j === 0 ? { face: 4, row: k, col: i } : null;
    default:
      return j === last ? { face: 5, row: last - k, col: i } : null;
  }
}

function buildCubies(n: number): Cubie[] {
  const identity: Matrix = [
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1],
  ];
  const out: Cubie[] = [];
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      for (let k = 0; k < n; k++) {
        const onSurface =
          i === 0 ||
          j === 0 ||
          k === 0 ||
          i === n - 1 ||
          j === n - 1 ||
          k === n - 1;
        if (!onSurface) continue;
        const stickers: Partial<Record<DirKey, Sticker>> = {};
        for (const { dir } of FACE_DIRS) {
          const s = stickerAt(dir, i, j, k, n);
          if (s) stickers[dir] = s;
        }
        out.push({
          id: `${i}-${j}-${k}`,
          pos: [i, j, k],
          orient: identity,
          stickers,
        });
      }
    }
  }
  return out;
}

const AXIS_INDEX: Record<Axis, number> = { x: 0, y: 1 };

function applyMove(cubies: Cubie[], move: Move, n: number): Cubie[] {
  const base = ROT[move.axis];
  const r = move.dir === 1 ? base : transpose(base);
  const o = (n - 1) / 2;
  const ai = AXIS_INDEX[move.axis];
  return cubies.map((cu) => {
    if (cu.pos[ai] !== move.layer) return cu;
    const centred = [cu.pos[0] - o, cu.pos[1] - o, cu.pos[2] - o];
    const moved = apply(r, centred);
    return {
      ...cu,
      pos: [
        Math.round(moved[0] + o),
        Math.round(moved[1] + o),
        Math.round(moved[2] + o),
      ] as [number, number, number],
      orient: multiply(r, cu.orient),
    };
  });
}

function initialFaces(count: number): number[] {
  return Array.from({ length: FACE_COUNT }, (_, k) => k % count);
}

export interface GlyphTumblerProps {
  glyphs?: (GlyphItem | string)[];
  background?: string;
  font?: React.CSSProperties;
  grid?: number;
  yaw?: number;
  pitch?: number;
  glyphScale?: number;
  face?: Partial<GlyphTumblerFace>;
  drag?: boolean;
  sensitivity?: number;
  cubeFill?: number;
  continuousRotate?: boolean;
  rotateSpeed?: number;
  isHovered?: boolean;
  style?: React.CSSProperties;
  onClick?: () => void;
}

export const GlyphTumbler: React.FC<GlyphTumblerProps> = ({
  glyphs = DEFAULT_GLYPHS,
  background = "transparent",
  font = DEFAULT_FONT,
  grid = 3,
  yaw = -35,
  pitch = -18,
  glyphScale = 0.95,
  face,
  drag = false,
  sensitivity = 5,
  cubeFill = 0.72,
  continuousRotate = true,
  rotateSpeed = 24, // degrees per second
  isHovered = false,
  style,
  onClick,
}) => {
  const faceStyle = { ...DEFAULT_FACE, ...face };
  const n = Math.max(2, Math.min(5, Math.round(grid)));

  const items = useMemo(() => {
    const list = (glyphs ?? [])
      .map((item) => ({ text: textOf(item), color: colorOf(item) }))
      .filter((item) => item.text.trim().length > 0);
    return list.length > 0 ? list : DEFAULT_GLYPHS.map((g) => ({ ...g }));
  }, [glyphs]);

  const {
    fontSize: _size,
    lineHeight: _leading,
    letterSpacing: _tracking,
    wordSpacing: _words,
    ...fontRest
  } = (font ?? {}) as React.CSSProperties;

  const family = String(fontRest.fontFamily ?? "sans-serif");
  const weight = String(fontRest.fontWeight ?? 900);
  const slant = String(fontRest.fontStyle ?? "normal");
  const fontKey = `${slant} ${weight} ${PROBE}px ${family}`;

  const wrapRef = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver((entries) => {
      const r = entries[0].contentRect;
      setBox({ w: r.width, h: r.height });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const size = Math.min(box.w || 65, box.h || 65) * cubeFill;
  const tile = size / n;

  const labelKey = useMemo(
    () => JSON.stringify(Array.from(new Set(items.map((i) => i.text)))),
    [items]
  );
  const [ink, setInk] = useState<Record<string, Ink>>({});

  useEffect(() => {
    let cancelled = false;
    const measure = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      if (!ctx || cancelled) return;
      ctx.font = fontKey;
      const next: Record<string, Ink> = {};
      for (const label of JSON.parse(labelKey) as string[]) {
        if (!label) continue;
        const m = ctx.measureText(label);
        const iA = m.actualBoundingBoxAscent || PROBE * 0.7;
        const iD = m.actualBoundingBoxDescent || PROBE * 0.1;
        const iL = m.actualBoundingBoxLeft || 0;
        const iR = m.actualBoundingBoxRight || m.width;
        const fA = m.fontBoundingBoxAscent || PROBE * 0.8;
        const fD = m.fontBoundingBoxDescent || PROBE * 0.2;
        const height = iA + iD;
        next[label] = {
          hRatio: Math.max(0.4, height / PROBE),
          wRatio: Math.max(0.4, (iL + iR) / PROBE),
          dxRatio: (m.width - iR + iL) / (2 * PROBE),
          dyRatio: (fD - fA - iD + iA) / (2 * PROBE),
        };
      }
      if (!cancelled) setInk(next);
    };

    if (typeof document === "undefined") return;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) measure();
      });
    } else {
      measure();
    }
    return () => {
      cancelled = true;
    };
  }, [labelKey, fontKey]);

  // Motion values for 3D rotation
  const orbitYaw = useMotionValue(0);
  const orbitPitch = useMotionValue(0);
  const [dragging, setDragging] = useState(false);
  const lastPoint = useRef<{ x: number; y: number } | null>(null);

  // Continuous 3D rotation loop
  useEffect(() => {
    if (!continuousRotate) return;

    let animId: number;
    let lastTime = performance.now();
    let currentYaw = yaw;
    let timeAcc = 0;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      orbitYaw.set(yaw);
      orbitPitch.set(pitch);
      return;
    }

    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - lastTime) / 1000);
      lastTime = now;

      if (!dragging) {
        // Slow rotation down on hover, but keep subtle continuous life
        const speedMultiplier = isHovered ? 0.35 : 1.0;
        currentYaw += rotateSpeed * dt * speedMultiplier;
        timeAcc += dt * speedMultiplier;

        // Elegant 3D precession (subtle dynamic pitch and yaw)
        const dynamicPitch = pitch + Math.sin(timeAcc * 0.85) * 8;
        orbitYaw.set(currentYaw % 360);
        orbitPitch.set(dynamicPitch);
      }

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, [continuousRotate, rotateSpeed, isHovered, dragging, yaw, pitch, orbitYaw, orbitPitch]);

  // Drag interaction handlers
  const beginDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!drag) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    lastPoint.current = { x: e.clientX, y: e.clientY };
    setDragging(true);
  };

  const moveDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const from = lastPoint.current;
    if (!drag || !from) return;
    const step = DRAG_DEG_PER_PX * sensitivity;
    lastPoint.current = { x: e.clientX, y: e.clientY };
    orbitYaw.set(orbitYaw.get() + (e.clientX - from.x) * step);

    const next = orbitPitch.get() - (e.clientY - from.y) * step;
    orbitPitch.set(
      Math.max(-PITCH_LIMIT - pitch, Math.min(PITCH_LIMIT - pitch, next))
    );
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!lastPoint.current) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    lastPoint.current = null;
    setDragging(false);
  };

  const [cubies] = useState<Cubie[]>(() => buildCubies(n));
  const [faceItems] = useState<number[]>(() => initialFaces(items.length));

  const half = tile / 2;
  const offset = (n - 1) / 2;

  const renderCubie = (cu: Cubie) => {
    const [i, j, k] = cu.pos;
    const x = (i - offset) * tile;
    const y = (j - offset) * tile;
    const z = (k - offset) * tile;

    return (
      <div
        key={cu.id}
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: tile,
          height: tile,
          marginLeft: -half,
          marginTop: -half,
          transformStyle: "preserve-3d",
          transform: `translate3d(${x}px, ${y}px, ${z}px) ${matrix3d(cu.orient)}`,
        }}
      >
        {FACE_DIRS.map(({ dir, place }) => {
          const sticker = cu.stickers[dir];
          const item = sticker
            ? items[faceItems[sticker.face] % items.length]
            : null;
          const label = item?.text ?? "";
          const metrics = ink[label] || FALLBACK_INK;

          const fit =
            label.length > 1
              ? Math.max(metrics.hRatio, metrics.wRatio)
              : metrics.hRatio;
          const glyphSize = (glyphScale * size) / fit;

          return (
            <div
              key={dir}
              style={{
                position: "absolute",
                inset: 0,
                background: faceStyle.edge,
                transform: place(half),
                backfaceVisibility: "hidden",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: faceStyle.inset,
                  overflow: "hidden",
                  background: faceStyle.fill,
                  borderRadius: faceStyle.radius,
                  boxShadow: "0 1px 2px rgba(9, 10, 8, 0.08)",
                }}
              >
                {sticker && label && (
                  <div
                    style={{
                      position: "absolute",
                      left: -sticker.col * tile - faceStyle.inset,
                      top: -sticker.row * tile - faceStyle.inset,
                      width: size,
                      height: size,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <span
                      style={{
                        ...fontRest,
                        fontSize: glyphSize,
                        lineHeight: 1,
                        color: item?.color,
                        whiteSpace: "pre",
                        transform: `translate(${glyphSize * metrics.dxRatio}px, ${
                          glyphSize * metrics.dyRatio
                        }px)`,
                      }}
                    >
                      {label}
                    </span>
                  </div>
                )}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: faceStyle.radius,
                    boxShadow: `inset 0 0 0 ${faceStyle.edgeWidth}px ${faceStyle.edge}, inset 0 1px 1px rgba(255, 255, 255, 0.45)`,
                    pointerEvents: "none",
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div
      ref={wrapRef}
      onClick={onClick}
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        overflow: "visible",
        background,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        perspective: `${size * PERSPECTIVE_RATIO}px`,
        userSelect: "none",
        cursor: "pointer",
        ...style,
      }}
      onPointerDown={beginDrag}
      onPointerMove={moveDrag}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      {size > 0 && (
        <motion.div
          style={{
            position: "relative",
            width: size,
            height: size,
            transformStyle: "preserve-3d",
            rotateX: orbitPitch,
            rotateY: orbitYaw,
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              transformStyle: "preserve-3d",
              willChange: "transform",
            }}
          >
            {cubies.map(renderCubie)}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default GlyphTumbler;
