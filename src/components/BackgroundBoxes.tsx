"use client";

import React, {
  useMemo,
  useRef,
  useState,
  useLayoutEffect,
  useCallback,
  useImperativeHandle,
  forwardRef,
  type CSSProperties,
} from "react";
import { motion } from "motion/react";

const PERSPECTIVE = 1000;

function screenToPlane(
  sx: number,
  sy: number,
  yawDeg: number,
  pitchDeg: number,
  p = PERSPECTIVE
): { x: number; y: number } | null {
  const a = (yawDeg * Math.PI) / 180;
  const b = (pitchDeg * Math.PI) / 180;
  const ca = Math.cos(a);
  const sa = Math.sin(a);
  const cb = Math.cos(b);
  const sb = Math.sin(b);

  const a11 = p * ca - sx * sa * cb;
  const a12 = sx * sb;
  const a21 = p * sa * sb - sy * sa * cb;
  const a22 = p * cb + sy * sb;

  const det = a11 * a22 - a12 * a21;
  if (!isFinite(det) || Math.abs(det) < 1e-6) return null;

  const b1 = sx * p;
  const b2 = sy * p;
  return {
    x: (b1 * a22 - a12 * b2) / det,
    y: (a11 * b2 - b1 * a21) / det,
  };
}

interface Cell {
  id: number;
  row: number;
  col: number;
  color: string;
}

interface Rotate {
  x?: number;
  y?: number;
}

interface ColorsProp {
  paletteCount?: number;
  [key: string]: string | number | undefined;
}

export interface BackgroundBoxesProps {
  backgroundColor?: string;
  boxSize?: number;
  borderWidth?: number;
  borderColor?: string;
  rotate?: Rotate;
  colors?: ColorsProp;
  style?: CSSProperties;
  className?: string;
}

export interface BackgroundBoxesHandle {
  handlePointerMove: (e: React.PointerEvent<HTMLElement> | PointerEvent) => void;
  leave: () => void;
}

const DEFAULT_SIA_COLORS = [
  "#5b6146", // Signature Studio Olive
  "#e0e6c3", // Pale Luminous Sage
  "#a8b087", // Soft Herb Accent
  "#d4be88", // Warm Pale Gold
  "#3a3d34", // Deep Architectural Stone
  "#faf9f5", // Warm Off-White Accent
];

export const BackgroundBoxes = forwardRef<BackgroundBoxesHandle, BackgroundBoxesProps>(
  (
    {
      backgroundColor = "transparent",
      boxSize = 48,
      borderWidth = 1,
      borderColor = "rgba(224, 230, 195, 0.08)",
      rotate = { x: 0, y: 0 },
      colors: colorsProp = {
        paletteCount: 6,
        color1: "#5b6146",
        color2: "#e0e6c3",
        color3: "#a8b087",
        color4: "#d4be88",
        color5: "#3a3d34",
        color6: "#faf9f5",
      },
      style,
      className,
    },
    ref
  ) => {
    const inDuration = 0;
    const outDuration = 1.1;

    const containerRef = useRef<HTMLDivElement>(null);
    const [rows, setRows] = useState(25);
    const [cols, setCols] = useState(25);

    const swingX = rotate?.x ?? 0;
    const swingY = rotate?.y ?? 0;

    const colors = useMemo(() => {
      const entries: string[] = [];
      if (colorsProp) {
        const count = Math.max(1, Math.min(10, colorsProp.paletteCount || 6));
        for (let i = 1; i <= count; i++) {
          const value = colorsProp[`color${i}`];
          if (typeof value === "string" && value.trim().length > 0) {
            entries.push(value.trim());
          }
        }
      }
      if (entries.length === 0) return DEFAULT_SIA_COLORS;
      return entries;
    }, [colorsProp]);

    const getRandomColor = useCallback(() => {
      if (colors.length === 0) return DEFAULT_SIA_COLORS[0];
      return colors[Math.floor(Math.random() * colors.length)];
    }, [colors]);

    const calculateGrid = useCallback(() => {
      const container = containerRef.current;
      if (!container) return;
      const w = container.clientWidth || container.offsetWidth || 1;
      const h = container.clientHeight || container.offsetHeight || 1;
      setCols(Math.max(1, Math.ceil(w / boxSize) + 4));
      setRows(Math.max(1, Math.ceil(h / boxSize) + 4));
    }, [boxSize]);

    useLayoutEffect(() => {
      calculateGrid();
      window.addEventListener("resize", calculateGrid);
      return () => window.removeEventListener("resize", calculateGrid);
    }, [calculateGrid]);

    const gridWidth = cols * boxSize;
    const gridHeight = rows * boxSize;

    const border = borderWidth ? `${borderWidth}px solid ${borderColor}` : undefined;

    const [lit, setLit] = useState<Cell | null>(null);
    const [fading, setFading] = useState<Cell[]>([]);
    const idRef = useRef(0);

    const leave = useCallback(() => {
      setLit((current) => {
        if (current) setFading((f) => [...f, current]);
        return null;
      });
    }, []);

    const processPointerCoords = useCallback(
      (clientX: number, clientY: number) => {
        const container = containerRef.current;
        if (!container) return;
        const rect = container.getBoundingClientRect();
        const sx = clientX - rect.left - rect.width / 2;
        const sy = clientY - rect.top - rect.height / 2;

        const point = screenToPlane(sx, sy, swingX, swingY);
        if (!point) return leave();

        const gx = point.x + gridWidth / 2;
        const gy = point.y + gridHeight / 2;
        const col = Math.floor(gx / boxSize);
        const row = Math.floor(gy / boxSize);
        if (col < 0 || col >= cols || row < 0 || row >= rows) return leave();

        setLit((current) => {
          if (current && current.row === row && current.col === col) {
            return current;
          }
          if (current) setFading((f) => [...f, current]);
          return {
            id: ++idRef.current,
            row,
            col,
            color: getRandomColor(),
          };
        });
      },
      [swingX, swingY, gridWidth, gridHeight, boxSize, cols, rows, getRandomColor, leave]
    );

    const handlePointerMove = useCallback(
      (event: React.PointerEvent<HTMLDivElement>) => {
        processPointerCoords(event.clientX, event.clientY);
      },
      [processPointerCoords]
    );

    // Expose imperative handle so parent sections can forward mouse moves
    useImperativeHandle(
      ref,
      () => ({
        handlePointerMove: (e: React.PointerEvent<HTMLElement> | PointerEvent) => {
          processPointerCoords(e.clientX, e.clientY);
        },
        leave,
      }),
      [processPointerCoords, leave]
    );

    useLayoutEffect(() => {
      if (fading.length === 0) return;
      const timer = setTimeout(() => setFading((f) => f.slice(1)), outDuration * 1000);
      return () => clearTimeout(timer);
    }, [fading, outDuration]);

    const boxes = useMemo(() => {
      const rowsArray = new Array(rows).fill(1);
      const colsArray = new Array(cols).fill(1);
      return rowsArray.map((_, i) => (
        <div
          key={`row-${i}`}
          style={{
            display: "flex",
            borderLeft: border,
            borderBottom: i === rows - 1 ? border : undefined,
          }}
        >
          {colsArray.map((_, j) => (
            <div
              key={`col-${j}`}
              style={{
                width: `${boxSize}px`,
                height: `${boxSize}px`,
                flexShrink: 0,
                boxSizing: "border-box",
                borderRight: border,
                borderTop: border,
              }}
            />
          ))}
        </div>
      ));
    }, [rows, cols, boxSize, border]);

    const cellStyle = (cell: Cell): CSSProperties => ({
      position: "absolute",
      left: cell.col * boxSize,
      top: cell.row * boxSize,
      width: boxSize,
      height: boxSize,
      backgroundColor: cell.color,
      pointerEvents: "none",
      boxShadow: `0 0 20px ${cell.color}66`,
    });

    return (
      <div
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={leave}
        className={className}
        style={{
          ...style,
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          overflow: "hidden",
          backgroundColor,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            perspective: `${PERSPECTIVE}px`,
            perspectiveOrigin: "center center",
            transformStyle: "preserve-3d",
          }}
        >
          <div
            style={{
              transform: `translate(-50%, -50%) rotateY(${swingX}deg) rotateX(${swingY}deg)`,
              position: "absolute",
              left: "50%",
              top: "50%",
              display: "flex",
              flexDirection: "column",
              transformOrigin: "center center",
              width: `${gridWidth}px`,
              height: `${gridHeight}px`,
              zIndex: 0,
            }}
          >
            {boxes}
            {fading.map((cell) => (
              <motion.div
                key={cell.id}
                initial={{ opacity: 1 }}
                animate={{ opacity: 0 }}
                transition={{ duration: outDuration, ease: "easeOut" }}
                style={cellStyle(cell)}
              />
            ))}
            {lit && (
              <motion.div
                key={lit.id}
                initial={{ opacity: inDuration > 0 ? 0 : 1 }}
                animate={{ opacity: 1 }}
                transition={{ duration: inDuration }}
                style={cellStyle(lit)}
              />
            )}
          </div>
        </div>
      </div>
    );
  }
);

BackgroundBoxes.displayName = "BackgroundBoxes";

export default BackgroundBoxes;
