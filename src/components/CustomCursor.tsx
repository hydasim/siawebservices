import React, { useEffect, useState, useRef } from 'react';

/**
 * Custom Minecraft-style pixelated cursor for SIA.
 * Renders an authentic crisp pixel art arrow and interactive pointer hand
 * using pixel-grid SVGs with shape-rendering: crispEdges.
 * Completely disabled on touch / mobile devices.
 */
export const CustomCursor: React.FC = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isVisible, setIsVisible] = useState(false);
  const [isPointer, setIsPointer] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isEnabled, setIsEnabled] = useState(false);

  const posRef = useRef({ x: -100, y: -100 });
  const isPointerRef = useRef(false);
  const rafIdRef = useRef<number | null>(null);

  useEffect(() => {
    // Disable on touch devices and small mobile viewports
    const isTouch =
      window.matchMedia('(pointer: coarse)').matches ||
      'ontouchstart' in window ||
      window.innerWidth < 768;

    if (isTouch) {
      setIsEnabled(false);
      return;
    }

    setIsEnabled(true);
    document.documentElement.classList.add('custom-cursor-active');

    const onMouseMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY };
      setIsVisible(true);

      // Detect interactive / clickable elements under cursor
      const target = e.target as HTMLElement | null;
      if (target) {
        const isClickable = !!target.closest(
          'a, button, [role="button"], input, select, textarea, label, [tabindex]:not([tabindex="-1"]), .cursor-pointer, [data-clickable]'
        );
        if (isClickable !== isPointerRef.current) {
          isPointerRef.current = isClickable;
          setIsPointer(isClickable);
        }
      }

      if (!rafIdRef.current) {
        rafIdRef.current = requestAnimationFrame(() => {
          setPos({ x: posRef.current.x, y: posRef.current.y });
          rafIdRef.current = null;
        });
      }
    };

    const onMouseDown = () => setIsClicking(true);
    const onMouseUp = () => setIsClicking(false);
    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    return () => {
      document.documentElement.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, []);

  if (!isEnabled || !isVisible) {
    return null;
  }

  // Hotspots:
  // Arrow tip is at (0, 0)
  // Hand index finger tip is at (3, 0) in 15x17 grid => scaled: offset by -4px, 0px
  const offsetX = isPointer ? -5 : 0;
  const offsetY = isPointer ? 0 : 0;

  return (
    <div
      className="fixed top-0 left-0 pointer-events-none z-[99999] select-none will-change-transform"
      style={{
        transform: `translate3d(${pos.x + offsetX}px, ${pos.y + offsetY}px, 0) ${
          isClicking ? 'scale(0.88) translateY(2px)' : 'scale(1)'
        }`,
        transition: 'transform 0.08s ease-out',
      }}
    >
      {!isPointer ? (
        /* Minecraft Classic Pixel Arrow (12x17 grid, rendered crisp at 24x34px) */
        <svg
          width="22"
          height="31"
          viewBox="0 0 12 17"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ shapeRendering: 'crispEdges' }}
          className="drop-shadow-[0_2px_4px_rgba(0,0,0,0.18)]"
        >
          {/* Black Outer Pixel Border */}
          <rect x="0" y="0" width="1" height="1" fill="#090a08" />
          <rect x="0" y="1" width="2" height="1" fill="#090a08" />
          <rect x="0" y="2" width="1" height="1" fill="#090a08" />
          <rect x="2" y="2" width="1" height="1" fill="#090a08" />
          <rect x="0" y="3" width="1" height="1" fill="#090a08" />
          <rect x="3" y="3" width="1" height="1" fill="#090a08" />
          <rect x="0" y="4" width="1" height="1" fill="#090a08" />
          <rect x="4" y="4" width="1" height="1" fill="#090a08" />
          <rect x="0" y="5" width="1" height="1" fill="#090a08" />
          <rect x="5" y="5" width="1" height="1" fill="#090a08" />
          <rect x="0" y="6" width="1" height="1" fill="#090a08" />
          <rect x="6" y="6" width="1" height="1" fill="#090a08" />
          <rect x="0" y="7" width="1" height="1" fill="#090a08" />
          <rect x="7" y="7" width="1" height="1" fill="#090a08" />
          <rect x="0" y="8" width="1" height="1" fill="#090a08" />
          <rect x="8" y="8" width="1" height="1" fill="#090a08" />
          <rect x="0" y="9" width="1" height="1" fill="#090a08" />
          <rect x="9" y="9" width="1" height="1" fill="#090a08" />
          <rect x="0" y="10" width="1" height="1" fill="#090a08" />
          <rect x="6" y="10" width="5" height="1" fill="#090a08" />
          <rect x="0" y="11" width="1" height="1" fill="#090a08" />
          <rect x="3" y="11" width="1" height="1" fill="#090a08" />
          <rect x="6" y="11" width="1" height="1" fill="#090a08" />
          <rect x="0" y="12" width="1" height="1" fill="#090a08" />
          <rect x="2" y="12" width="1" height="1" fill="#090a08" />
          <rect x="4" y="12" width="1" height="1" fill="#090a08" />
          <rect x="7" y="12" width="1" height="1" fill="#090a08" />
          <rect x="0" y="13" width="2" height="1" fill="#090a08" />
          <rect x="4" y="13" width="1" height="1" fill="#090a08" />
          <rect x="7" y="13" width="1" height="1" fill="#090a08" />
          <rect x="0" y="14" width="1" height="1" fill="#090a08" />
          <rect x="5" y="14" width="1" height="1" fill="#090a08" />
          <rect x="8" y="14" width="1" height="1" fill="#090a08" />
          <rect x="5" y="15" width="1" height="1" fill="#090a08" />
          <rect x="8" y="15" width="1" height="1" fill="#090a08" />
          <rect x="6" y="16" width="2" height="1" fill="#090a08" />

          {/* White Pixel Interior */}
          <rect x="1" y="2" width="1" height="10" fill="#ffffff" />
          <rect x="2" y="3" width="1" height="7" fill="#ffffff" />
          <rect x="3" y="4" width="1" height="5" fill="#ffffff" />
          <rect x="4" y="5" width="1" height="3" fill="#ffffff" />
          <rect x="5" y="6" width="1" height="2" fill="#ffffff" />
          <rect x="6" y="7" width="1" height="1" fill="#ffffff" />
          <rect x="7" y="8" width="1" height="1" fill="#ffffff" />
          <rect x="8" y="9" width="1" height="1" fill="#ffffff" />
          {/* Stem White Fill */}
          <rect x="2" y="11" width="1" height="1" fill="#ffffff" />
          <rect x="4" y="11" width="2" height="1" fill="#ffffff" />
          <rect x="5" y="12" width="2" height="1" fill="#ffffff" />
          <rect x="5" y="13" width="2" height="1" fill="#ffffff" />
          <rect x="6" y="14" width="2" height="1" fill="#ffffff" />
          <rect x="6" y="15" width="2" height="1" fill="#ffffff" />

          {/* Subtle Stepped Shading Pixel Line for Authentic Texture */}
          <rect x="2" y="10" width="1" height="1" fill="#e4e2df" />
          <rect x="5" y="11" width="1" height="1" fill="#e4e2df" />
          <rect x="6" y="13" width="1" height="1" fill="#e4e2df" />
          <rect x="7" y="15" width="1" height="1" fill="#e4e2df" />
        </svg>
      ) : (
        /* Minecraft Pixel Pointing Glove / Hand Cursor (15x17 grid, 26x30px) */
        <svg
          width="26"
          height="30"
          viewBox="0 0 15 17"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ shapeRendering: 'crispEdges' }}
          className="drop-shadow-[0_2px_6px_rgba(9,10,8,0.22)]"
        >
          {/* Black Outer Pixel Border */}
          <rect x="4" y="0" width="2" height="1" fill="#090a08" />
          <rect x="3" y="1" width="1" height="5" fill="#090a08" />
          <rect x="6" y="1" width="1" height="5" fill="#090a08" />
          <rect x="8" y="5" width="2" height="1" fill="#090a08" />
          <rect x="1" y="6" width="2" height="1" fill="#090a08" />
          <rect x="7" y="6" width="1" height="2" fill="#090a08" />
          <rect x="10" y="6" width="1" height="1" fill="#090a08" />
          <rect x="12" y="6" width="2" height="1" fill="#090a08" />
          <rect x="0" y="7" width="1" height="3" fill="#090a08" />
          <rect x="3" y="7" width="1" height="3" fill="#090a08" />
          <rect x="10" y="7" width="1" height="3" fill="#090a08" />
          <rect x="14" y="7" width="1" height="3" fill="#090a08" />
          <rect x="1" y="10" width="1" height="1" fill="#090a08" />
          <rect x="14" y="10" width="1" height="1" fill="#090a08" />
          <rect x="2" y="11" width="1" height="2" fill="#090a08" />
          <rect x="14" y="11" width="1" height="1" fill="#090a08" />
          <rect x="13" y="12" width="1" height="2" fill="#090a08" />
          <rect x="3" y="13" width="1" height="2" fill="#090a08" />
          <rect x="12" y="14" width="1" height="2" fill="#090a08" />
          <rect x="4" y="15" width="1" height="1" fill="#090a08" />
          <rect x="4" y="16" width="8" height="1" fill="#090a08" />

          {/* White Glove Pixel Fill */}
          <rect x="4" y="1" width="2" height="5" fill="#ffffff" />
          <rect x="4" y="6" width="3" height="1" fill="#ffffff" />
          <rect x="8" y="6" width="2" height="1" fill="#ffffff" />
          <rect x="1" y="7" width="2" height="3" fill="#ffffff" />
          <rect x="4" y="7" width="3" height="3" fill="#ffffff" />
          <rect x="8" y="7" width="2" height="3" fill="#ffffff" />
          <rect x="11" y="7" width="3" height="3" fill="#ffffff" />
          <rect x="2" y="10" width="12" height="1" fill="#ffffff" />
          <rect x="3" y="11" width="11" height="1" fill="#ffffff" />
          <rect x="3" y="12" width="10" height="1" fill="#ffffff" />
          <rect x="4" y="13" width="9" height="1" fill="#ffffff" />
          <rect x="4" y="14" width="8" height="1" fill="#ffffff" />
          <rect x="5" y="15" width="7" height="1" fill="#ffffff" />

          {/* Refined SIA Olive Accent Stitch Line on Cuff */}
          <rect x="5" y="15" width="1" height="1" fill="#5b6146" />
          <rect x="7" y="15" width="1" height="1" fill="#5b6146" />
          <rect x="9" y="15" width="1" height="1" fill="#5b6146" />
          <rect x="11" y="15" width="1" height="1" fill="#5b6146" />
        </svg>
      )}
    </div>
  );
};
