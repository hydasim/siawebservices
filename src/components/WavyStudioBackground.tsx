import React from 'react';

/**
 * WavyStudioBackground recreates the soft, wavy, off-white studio surface
 * with organic lighting and gentle shadow contours matching the promotional NFC video.
 */
export const WavyStudioBackground: React.FC = () => {
  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0"
      aria-hidden="true"
    >
      {/* Base Lighting Gradient: Key light from upper-left, soft falloff to lower-right */}
      <div
        className="absolute inset-0 w-full h-full"
        style={{
          background:
            'radial-gradient(120% 110% at 30% 15%, #f6f5ee 0%, #eeebe2 38%, #e8e3d7 65%, #ded7cb 100%)',
        }}
      />

      {/* SVG Soft Undulating Wavy Folds and Natural Shadow Variations */}
      <svg
        className="absolute inset-0 w-full h-full object-cover"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        viewBox="0 0 1440 900"
      >
        <defs>
          {/* Gaussian blur filters for silky, organic shadow transitions */}
          <filter id="soft-blur-sm" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="35" />
          </filter>
          <filter id="soft-blur-md" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="60" />
          </filter>
          <filter id="soft-blur-lg" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="95" />
          </filter>

          {/* Linear gradients for subtle light & shadow crests */}
          <linearGradient id="crest-light" x1="0%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%" stopColor="#faf9f4" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#f3f0e6" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#ebe6da" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="trough-shadow" x1="0%" y1="0%" x2="100%" y2="90%">
            <stop offset="0%" stopColor="#ded7ca" stopOpacity="0" />
            <stop offset="45%" stopColor="#d6cebf" stopOpacity="0.5" />
            <stop offset="75%" stopColor="#cfc6b5" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#c7bfae" stopOpacity="0.3" />
          </linearGradient>

          <linearGradient id="diagonal-flow" x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#f7f6f0" stopOpacity="0.7" />
            <stop offset="35%" stopColor="#ede9df" stopOpacity="0.3" />
            <stop offset="70%" stopColor="#dfd8cb" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#d4ccbd" stopOpacity="0.6" />
          </linearGradient>
        </defs>

        {/* Ambient Under-Shadow Fold: bottom-left to center */}
        <path
          d="M-100,600 C300,520 700,740 1200,620 C1400,580 1550,650 1600,720 L1600,1050 L-100,1050 Z"
          fill="url(#trough-shadow)"
          filter="url(#soft-blur-lg)"
        />

        {/* Diagonal Soft Ridge 1 (Upper Highlight Wave) */}
        <path
          d="M-50,150 C250,90 650,260 1050,140 C1250,80 1450,160 1550,110 L1550,-50 L-50,-50 Z"
          fill="url(#crest-light)"
          filter="url(#soft-blur-md)"
        />

        {/* Mid-Surface Undulating Contour (Soft Valley Shadow) */}
        <path
          d="M-100,320 C200,240 500,430 900,310 C1200,220 1400,380 1600,290 L1600,480 C1350,560 1050,420 700,510 C350,600 100,450 -100,520 Z"
          fill="url(#trough-shadow)"
          filter="url(#soft-blur-md)"
          opacity="0.8"
        />

        {/* Diagonal Wave Crest (Light ribbon matching video table highlights) */}
        <path
          d="M-50,420 C280,330 680,520 1100,380 C1350,300 1500,410 1600,360 L1600,430 C1450,490 1250,390 950,490 C550,610 200,430 -50,510 Z"
          fill="url(#crest-light)"
          filter="url(#soft-blur-sm)"
          opacity="0.9"
        />

        {/* Lower Ambient Floor Transition */}
        <path
          d="M-100,750 C350,680 750,860 1250,720 C1450,660 1550,730 1600,760 L1600,1000 L-100,1000 Z"
          fill="url(#diagonal-flow)"
          filter="url(#soft-blur-lg)"
        />
      </svg>

      {/* Tactile Studio Matte Micro-Grain (matches video sensor noise & paper texture) */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.035] mix-blend-overlay"
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="studio-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.75"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#studio-grain)" />
      </svg>
    </div>
  );
};

export default WavyStudioBackground;
