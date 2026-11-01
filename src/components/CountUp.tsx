import React, { useEffect, useRef, useState } from 'react';

export interface CountUpProps {
  value?: string;
  end?: number;
  start?: number;
  duration?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

/**
 * Parses numeric strings like "0.3s", "100%", "3.4x", "380+"
 */
function parseValueString(val: string): { target: number; decimals: number; prefix: string; suffix: string } {
  // Match prefix, numeric portion (including decimal), and suffix
  const match = val.match(/^([^0-9.-]*)([0-9]+(?:\.[0-9]+)?)(.*)$/);
  if (!match) {
    return { target: 0, decimals: 0, prefix: '', suffix: '' };
  }
  const prefix = match[1] || '';
  const numStr = match[2];
  const suffix = match[3] || '';
  const target = parseFloat(numStr);
  const decimalParts = numStr.split('.');
  const decimals = decimalParts.length > 1 ? decimalParts[1].length : 0;

  return { target, decimals, prefix, suffix };
}

export const CountUp: React.FC<CountUpProps> = ({
  value,
  end,
  start,
  duration = 1800,
  decimals,
  prefix = '',
  suffix = '',
  className,
}) => {
  const containerRef = useRef<HTMLSpanElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  // Compute parsed values
  const parsed = value ? parseValueString(value) : null;
  const targetNumber = end !== undefined ? end : parsed ? parsed.target : 0;
  const finalDecimals = decimals !== undefined ? decimals : parsed ? parsed.decimals : 0;
  const finalPrefix = prefix || (parsed ? parsed.prefix : '');
  const finalSuffix = suffix || (parsed ? parsed.suffix : '');
  const startNumber = start !== undefined ? start : 0;

  // Initial display value (e.g., "0.0s" or "0%")
  const initialDisplay = `${finalPrefix}${startNumber.toFixed(finalDecimals)}${finalSuffix}`;
  const [displayValue, setDisplayValue] = useState<string>(initialDisplay);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || hasAnimated) return;

    // Support reduced motion preference
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayValue(`${finalPrefix}${targetNumber.toFixed(finalDecimals)}${finalSuffix}`);
      setHasAnimated(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          observer.disconnect();

          let startTime: number | null = null;
          const range = targetNumber - startNumber;

          // Ease-out cubic animation
          const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

          const step = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const elapsed = timestamp - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easedProgress = easeOutCubic(progress);

            const current = startNumber + range * easedProgress;
            setDisplayValue(`${finalPrefix}${current.toFixed(finalDecimals)}${finalSuffix}`);

            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              setDisplayValue(`${finalPrefix}${targetNumber.toFixed(finalDecimals)}${finalSuffix}`);
            }
          };

          requestAnimationFrame(step);
        }
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, [hasAnimated, startNumber, targetNumber, finalDecimals, finalPrefix, finalSuffix, duration]);

  return (
    <span ref={containerRef} className={className}>
      {displayValue}
    </span>
  );
};

export default CountUp;
