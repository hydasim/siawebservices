import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ProjectData, PROJECTS } from '../data/content';
import { useScrollReveal } from '../utils/useScrollReveal';

interface SelectedWorkSectionProps {
  onSelectProject: (project: ProjectData) => void;
}

export const SelectedWorkSection: React.FC<SelectedWorkSectionProps> = ({ onSelectProject }) => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isTextTransitioning, setIsTextTransitioning] = useState<boolean>(false);
  const timerRef = useRef<number | null>(null);

  const { ref: sectionRef } = useScrollReveal({ threshold: 0.1 });

  // Exactly 9 projects guaranteed
  const totalCards = PROJECTS.length; // 9
  const activeProject = PROJECTS[activeIndex] || PROJECTS[0];

  // Go to next card
  const handleNext = useCallback(() => {
    setIsTextTransitioning(true);
    setActiveIndex((prev) => (prev + 1) % totalCards);
    setTimeout(() => setIsTextTransitioning(false), 280);
  }, [totalCards]);

  // Go to previous card
  const handlePrev = useCallback(() => {
    setIsTextTransitioning(true);
    setActiveIndex((prev) => (prev - 1 + totalCards) % totalCards);
    setTimeout(() => setIsTextTransitioning(false), 280);
  }, [totalCards]);

  // Jump to specific card index or open enlarged image if already active
  const handleCardClick = (index: number) => {
    if (index === activeIndex) {
      onSelectProject(PROJECTS[index]);
    } else {
      setIsTextTransitioning(true);
      setActiveIndex(index);
      setTimeout(() => setIsTextTransitioning(false), 280);
    }
  };

  // Continuous auto-rotation every 3.8 seconds
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (isPaused || prefersReducedMotion) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = window.setInterval(() => {
      handleNext();
    }, 3800);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, handleNext]);

  // Calculate 3D transformation properties for each of the 9 cards
  // Generous, crisp fanning ensures all cards behind remain distinctly visible with zero blur
  const getCardTransform = (index: number) => {
    let diff = (index - activeIndex) % totalCards;
    if (diff > 4) diff -= totalCards;
    if (diff < -4) diff += totalCards;

    switch (diff) {
      case 0:
        return {
          transform: 'translate3d(0px, 0px, 50px) scale(1) rotateY(0deg)',
          zIndex: 45,
          opacity: 1,
          filter: 'brightness(1) blur(0px)',
          boxShadow: '0 25px 50px -12px rgba(9, 10, 8, 0.40)',
        };
      case 1:
        return {
          transform: 'translate3d(65px, 0px, -20px) scale(0.94) rotateY(-8deg)',
          zIndex: 38,
          opacity: 0.96,
          filter: 'brightness(0.96) blur(0px)',
          boxShadow: '0 18px 36px -10px rgba(9, 10, 8, 0.28)',
        };
      case -1:
        return {
          transform: 'translate3d(-55px, 0px, -20px) scale(0.94) rotateY(8deg)',
          zIndex: 37,
          opacity: 0.96,
          filter: 'brightness(0.96) blur(0px)',
          boxShadow: '0 18px 36px -10px rgba(9, 10, 8, 0.28)',
        };
      case 2:
        return {
          transform: 'translate3d(125px, 0px, -55px) scale(0.88) rotateY(-14deg)',
          zIndex: 28,
          opacity: 0.92,
          filter: 'brightness(0.92) blur(0px)',
          boxShadow: '0 14px 28px -8px rgba(9, 10, 8, 0.24)',
        };
      case -2:
        return {
          transform: 'translate3d(-105px, 0px, -55px) scale(0.88) rotateY(14deg)',
          zIndex: 27,
          opacity: 0.92,
          filter: 'brightness(0.92) blur(0px)',
          boxShadow: '0 14px 28px -8px rgba(9, 10, 8, 0.24)',
        };
      case 3:
        return {
          transform: 'translate3d(180px, 0px, -95px) scale(0.82) rotateY(-19deg)',
          zIndex: 20,
          opacity: 0.86,
          filter: 'brightness(0.88) blur(0px)',
          boxShadow: '0 10px 22px -6px rgba(9, 10, 8, 0.20)',
        };
      case -3:
        return {
          transform: 'translate3d(-150px, 0px, -95px) scale(0.82) rotateY(19deg)',
          zIndex: 19,
          opacity: 0.86,
          filter: 'brightness(0.88) blur(0px)',
          boxShadow: '0 10px 22px -6px rgba(9, 10, 8, 0.20)',
        };
      case 4:
        return {
          transform: 'translate3d(230px, 0px, -135px) scale(0.76) rotateY(-24deg)',
          zIndex: 12,
          opacity: 0.80,
          filter: 'brightness(0.84) blur(0px)',
          boxShadow: '0 8px 18px -6px rgba(9, 10, 8, 0.16)',
        };
      case -4:
      default:
        return {
          transform: 'translate3d(-185px, 0px, -135px) scale(0.76) rotateY(24deg)',
          zIndex: 11,
          opacity: 0.80,
          filter: 'brightness(0.84) blur(0px)',
          boxShadow: '0 8px 18px -6px rgba(9, 10, 8, 0.16)',
        };
    }
  };

  return (
    <section
      ref={sectionRef}
      id="work"
      className="relative w-full bg-[#faf9f5] py-20 lg:py-28 border-b border-[#c5c7c1]/50 overflow-hidden"
    >
      <div className="w-full px-5 md:px-10 lg:px-20">
        {/* Section Headline */}
        <div className="mb-10 lg:mb-14">
          <h2 className="font-['Playfair_Display'] text-[32px] md:text-[44px] text-[#090a08] leading-tight">
            Our Projects
          </h2>
        </div>

        {/* 2-Column Split Layout: Text strictly on Left (5 cols), 9 Cards strictly on Right (7 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* LEFT COLUMN (Strictly Left): Clean Synchronized Project Information */}
          <div className="lg:col-span-5 flex flex-col justify-center z-10">
            <div
              className={`transition-all duration-300 ease-out ${
                isTextTransitioning
                  ? 'opacity-0 -translate-y-2'
                  : 'opacity-100 translate-y-0'
              }`}
            >
              {/* Project Index Counter */}
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs text-[#5b6146] font-mono font-semibold tracking-wider">
                  0{activeIndex + 1} / 0{totalCards}
                </span>
                <span className="w-8 h-[1px] bg-[#c5c7c1]"></span>
                <span className="text-[11px] font-medium text-[#757873] uppercase tracking-wider">
                  {activeProject.category}
                </span>
              </div>

              {/* Project Title */}
              <h3 className="font-['Playfair_Display'] text-[30px] sm:text-[36px] xl:text-[42px] font-medium text-[#090a08] leading-[1.15] mb-3">
                {activeProject.title}
              </h3>

              {/* Tagline */}
              <p className="text-[15px] sm:text-[16px] text-[#2c2e2a] font-medium leading-relaxed mb-3">
                {activeProject.tagline}
              </p>

              {/* Description */}
              <p className="text-[13.5px] text-[#555853] leading-relaxed mb-6 font-normal">
                {activeProject.description}
              </p>



              {/* Minimal Navigation Dots to browse all 9 cards */}
              <div className="flex items-center gap-1.5 pt-1">
                {PROJECTS.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => {
                      setIsTextTransitioning(true);
                      setActiveIndex(i);
                      setTimeout(() => setIsTextTransitioning(false), 280);
                    }}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      i === activeIndex
                        ? 'w-6 bg-[#090a08]'
                        : 'w-2 bg-[#c5c7c1]/80 hover:bg-[#757873]'
                    }`}
                    aria-label={`Go to project ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN (Strictly Right): 9 Enlarged Square 3D Cards */}
          <div
            className="lg:col-span-7 flex items-center justify-center lg:justify-end lg:pr-4 select-none relative min-h-[380px] sm:min-h-[440px] md:min-h-[480px] lg:min-h-[520px] py-4"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            style={{
              perspective: '1400px',
              perspectiveOrigin: 'center center',
            }}
          >
            {/* 3D Stage Container with enlarged square aspect ratio */}
            <div
              className="relative w-[320px] sm:w-[360px] md:w-[400px] lg:w-[430px] xl:w-[460px] aspect-square flex items-center justify-center"
              style={{
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Exactly 9 Cards Arranged in 3D Space */}
              {PROJECTS.map((project, idx) => {
                const style3D = getCardTransform(idx);
                const isCurrent = idx === activeIndex;

                return (
                  <div
                    key={project.id}
                    onClick={() => handleCardClick(idx)}
                    className="absolute inset-0 w-full h-full rounded-2xl overflow-hidden cursor-pointer will-change-transform"
                    style={{
                      transform: style3D.transform,
                      zIndex: style3D.zIndex,
                      opacity: style3D.opacity,
                      filter: style3D.filter,
                      boxShadow: style3D.boxShadow,
                      transition:
                        'transform 750ms cubic-bezier(0.2, 1, 0.35, 1), opacity 750ms cubic-bezier(0.2, 1, 0.35, 1), filter 750ms ease-out, box-shadow 750ms ease-out',
                      transformStyle: 'preserve-3d',
                      backfaceVisibility: 'hidden',
                    }}
                    role="button"
                    tabIndex={0}
                    aria-label={`Project card: ${project.title} (${project.category})`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        handleCardClick(idx);
                      }
                    }}
                  >
                    {/* Card Surface Frame */}
                    <div className="relative w-full h-full bg-[#1b1c1a] rounded-2xl overflow-hidden border border-white/20 group shadow-md">
                      {/* Photographic Project Imagery */}
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                        loading="lazy"
                      />

                      {/* Ambient Gradient Vignette for Depth */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

                      {/* Top Badge: 01 to 09 */}
                      <div className="absolute top-3.5 left-3.5 pointer-events-none z-10">
                        <span className="px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white bg-black/60 backdrop-blur-sm rounded-full border border-white/20">
                          0{idx + 1} / 09
                        </span>
                      </div>

                      {/* Bottom Title */}
                      <div className="absolute bottom-0 left-0 right-0 p-4 text-white pointer-events-none z-10">
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-[#e0e6c3] block mb-0.5 line-clamp-1">
                          {project.category}
                        </span>
                        <h4 className="font-['Playfair_Display'] text-[18px] sm:text-[20px] font-semibold text-white leading-tight line-clamp-1">
                          {project.title}
                        </h4>
                      </div>

                      {/* Card Rim Highlight */}
                      {isCurrent && (
                        <div className="absolute inset-0 rounded-2xl ring-2 ring-white/40 pointer-events-none shadow-inner" />
                      )}
                    </div>
                  </div>
                );
              })}

              {/* Transparent Manual Scroll Buttons on Both Sides of the Photos */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrev();
                }}
                aria-label="Scroll to previous card"
                title="Previous photo"
                className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-50 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/30 hover:bg-black/60 text-white backdrop-blur-md border border-white/30 hover:border-white/60 shadow-lg flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[22px]">chevron_left</span>
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                aria-label="Scroll to next card"
                title="Next photo"
                className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-50 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/30 hover:bg-black/60 text-white backdrop-blur-md border border-white/30 hover:border-white/60 shadow-lg flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[22px]">chevron_right</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SelectedWorkSection;
