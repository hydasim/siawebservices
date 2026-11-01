import React, { useEffect, useRef } from 'react';
import { useScrollReveal } from '../utils/useScrollReveal';

export const NfcShowcaseSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgVideoRef = useRef<HTMLVideoElement | null>(null);

  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();
  const { ref: gridRef, isVisible: gridVisible } = useScrollReveal({ threshold: 0.1 });

  // Ensure the background video ONLY plays when this section is in the viewport
  useEffect(() => {
    const video = bgVideoRef.current;
    const section = sectionRef.current;
    if (!video || !section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="nfc"
      className="relative w-full bg-[#ddd9cf] py-16 md:py-24 border-b border-[#c5c7c1]/60 overflow-hidden"
    >
      {/* 16:9 Ambient Video Layer: Strictly Contained, Autoplays & Loops Only in this Section */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none select-none z-0">
        <video
          ref={bgVideoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          className="w-full h-full object-cover object-right lg:object-center pointer-events-none select-none opacity-95"
        >
          <source src="/assets/aistudio/nfc_bg_169_optimized.mp4" type="video/mp4" />
          <source src="/assets/aistudio/lv_0_20261028204103_2068e179.mp4" type="video/mp4" />
        </video>
        {/* Subtle soft edge gradient vignette to ensure seamless blending at top and bottom borders */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-[#ddd9cf]/40 via-transparent to-[#ddd9cf]/40" />
      </div>

      {/* Foreground Content: Sits cleanly Above the 16:9 Video */}
      <div className="w-full px-5 md:px-10 lg:px-20 relative z-10">
        {/* Section Header */}
        <div
          ref={headerRef}
          className={`mb-10 transition-all duration-700 ease-out ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="max-w-xl">
            <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#5b6146] mb-2 block">
              Tap Into Something Better
            </span>
            <h2 className="font-['Playfair_Display'] text-[32px] md:text-[42px] text-[#090a08] leading-tight mb-5">
              One small tap. More ways to connect.
            </h2>
            <a
              href="#contact"
              className="inline-flex h-11 px-6 bg-[#090a08] text-white text-[14px] font-semibold items-center justify-center hover:bg-[#5b6146] rounded-[1px] shadow-sm cursor-pointer btn-press"
            >
              Explore NFC Solutions
            </a>
          </div>
        </div>

        {/* Feature Grid: 4 Core Artifacts & Explainer positioned on the left, leaving the right phone animation visible */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Artifacts Catalogue Cards positioned on the left */}
          <div ref={gridRef} className="lg:col-span-7 xl:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Item 1 */}
            <div
              style={{ transitionDelay: '0ms' }}
              className={`bg-white/90 backdrop-blur-md p-5 rounded-sm shadow-sm border-l-2 border-[#090a08] border border-[#c5c7c1]/40 card-lift-hover transition-all duration-700 ease-out ${
                gridVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <h4 className="font-['Playfair_Display'] text-[18px] md:text-[20px] font-semibold text-[#090a08] mb-1">
                Custom NFC Business Cards
              </h4>
              <p className="text-[13px] text-[#454843] leading-relaxed">
                Matte black soft-touch anodized core or unbleached ivory linen paper texture with tactile debossed geometry.
              </p>
            </div>

            {/* Item 2 */}
            <div
              style={{ transitionDelay: '100ms' }}
              className={`bg-white/90 backdrop-blur-md p-5 rounded-sm shadow-sm border-l-2 border-[#5b6146] border border-[#c5c7c1]/40 card-lift-hover transition-all duration-700 ease-out ${
                gridVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <h4 className="font-['Playfair_Display'] text-[18px] md:text-[20px] font-semibold text-[#090a08] mb-1">
                Google Review NFC Stands
              </h4>
              <p className="text-[13px] text-[#454843] leading-relaxed">
                Solid milled oak plinths designed for hospitality counters and salon reception desks with direct Google destination mapping.
              </p>
            </div>

            {/* Item 3 */}
            <div
              style={{ transitionDelay: '200ms' }}
              className={`bg-white/90 backdrop-blur-md p-5 rounded-sm shadow-sm border-l-2 border-[#757873] border border-[#c5c7c1]/40 card-lift-hover transition-all duration-700 ease-out ${
                gridVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <h4 className="font-['Playfair_Display'] text-[18px] md:text-[20px] font-semibold text-[#090a08] mb-1">
                Smart Contact Sharing
              </h4>
              <p className="text-[13px] text-[#454843] leading-relaxed">
                Direct contactless vCard download to client iOS &amp; Android address books with zero app download prerequisite.
              </p>
            </div>

            {/* Item 4 */}
            <div
              style={{ transitionDelay: '300ms' }}
              className={`bg-white/90 backdrop-blur-md p-5 rounded-sm shadow-sm border-l-2 border-[#5b6146] border border-[#c5c7c1]/40 card-lift-hover transition-all duration-700 ease-out ${
                gridVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <h4 className="font-['Playfair_Display'] text-[18px] md:text-[20px] font-semibold text-[#090a08] mb-1">
                Restaurant NFC Menus
              </h4>
              <p className="text-[13px] text-[#454843] leading-relaxed">
                Dual-layer NFC and optical QR ceramic pucks, instantly routing patrons to real-time dietary and beverage offerings.
              </p>
            </div>

            {/* Technical Explainer Notice */}
            <div
              style={{ transitionDelay: '400ms' }}
              className={`sm:col-span-2 bg-[#ede9df]/95 backdrop-blur-md p-5 rounded-sm mt-2 border border-[#c5c7c1]/70 shadow-sm transition-all duration-700 ease-out ${
                gridVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-[#5b6146] text-2xl mt-0.5 shrink-0 nfc-pulse-icon" aria-hidden="true">
                  info
                </span>
                <div>
                  <span className="text-[11px] font-semibold text-[#090a08] uppercase tracking-wider block mb-1">
                    Precision Protocol Clarification
                  </span>
                  <p className="text-[13px] text-[#454843] leading-relaxed">
                    Tap the artifact against any compatible smartphone to open the linked digital portal. Our NFC architecture smoothly routes visitors straight to your official Google Business profile review modal, eliminating search friction without violating search engine guidelines.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right column remains open and unobstructed on desktop so the 16:9 video action is clearly visible */}
          <div className="hidden lg:block lg:col-span-5 xl:col-span-6 pointer-events-none min-h-[420px]" />
        </div>
      </div>
    </section>
  );
};

export default NfcShowcaseSection;
