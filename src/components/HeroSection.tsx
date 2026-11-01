import React, { useRef } from 'react';
import { HeroCanvas } from './HeroCanvas';
import { NfcExplodedHero } from './NfcExplodedHero';

interface HeroSectionProps {
  onExploreServices?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onExploreServices }) => {
  const pinContainerRef = useRef<HTMLDivElement | null>(null);

  return (
    <section
      id="hero-pin-container"
      ref={pinContainerRef}
      className="relative w-full bg-[#faf9f5] border-b border-[#c5c7c1]/40 lg:min-h-[190vh]"
    >
      {/* Pinned Sticky Stage on Desktop */}
      <div className="lg:sticky lg:top-0 w-full min-h-[calc(100vh-5rem)] flex items-center py-8 md:py-16 overflow-hidden">
        {/* Interactive Background Canvas - tracks mouse movements & wave ripples */}
        <HeroCanvas />

        <div className="relative z-10 w-full px-5 md:px-10 lg:px-12 xl:px-16 max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 xl:gap-12 items-center">
            {/* Left Editorial Copy with Polished Staggered Entrance */}
            <div className="lg:col-span-5 xl:col-span-5 flex flex-col items-start pr-0 lg:pr-4">
              <span className="animate-hero-eyebrow text-[12px] font-semibold uppercase tracking-[0.2em] text-[#5b6146] mb-3">
                Digital Services · NFC Solutions
              </span>
              <h1 className="animate-hero-headline font-['Playfair_Display'] text-[38px] leading-[1.12] sm:text-[48px] md:text-[58px] xl:text-[64px] md:leading-[1.1] text-[#090a08] tracking-tight mb-5">
                Your business, <span className="italic font-['Playfair_Display'] text-[#090a08]">better connected.</span>
              </h1>
              <p className="animate-hero-copy font-geist-pixel text-[15px] md:text-[17px] leading-[1.65] text-[#454843] max-w-xl mb-7 font-normal">
                From tap-to-connect NFC products to websites, apps and content, we help businesses create better experiences for their customers.
              </p>

              <div className="animate-hero-actions flex flex-wrap items-center gap-4 mb-8">
                <a
                  href="#contact"
                  className="h-11 px-7 bg-[#090a08] text-white text-[14px] font-semibold flex items-center justify-center hover:bg-[#5b6146] rounded-[1px] shadow-sm btn-press cursor-pointer"
                >
                  Let&apos;s Talk
                </a>
                <a
                  href="#services"
                  onClick={onExploreServices}
                  className="text-[14px] font-semibold text-[#090a08] flex items-center gap-2 group transition-colors hover:text-[#5b6146] py-2 cursor-pointer"
                >
                  <span className="nav-link-animated">Explore Our Services</span>
                  <span className="transition-transform duration-200 ease-out group-hover:translate-x-1.5">→</span>
                </a>
              </div>

              {/* Bottom Editorial Meta */}
              <div className="animate-hero-meta w-full pt-4 border-t border-[#c5c7c1]/60 flex items-center text-[#454843]">
                <span className="text-[11px] font-medium tracking-widest uppercase text-[#454843]">
                  NFC Products / Digital Experiences / Creative Services
                </span>
              </div>
            </div>

            {/* Right Product Showcase: Scroll-Driven 3D Exploded-View Animation */}
            <div className="lg:col-span-7 xl:col-span-7 relative mt-4 lg:mt-0 flex items-center justify-center w-full">
              <div className="relative w-full flex items-center justify-center">
                <NfcExplodedHero containerRef={pinContainerRef} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
