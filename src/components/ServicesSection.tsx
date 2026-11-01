import React from 'react';
import { useScrollReveal } from '../utils/useScrollReveal';
import { CountUp } from './CountUp';

interface ServicesSectionProps {
  onSelectService?: (serviceName: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();
  const { ref: gridRef, isVisible: gridVisible } = useScrollReveal({ threshold: 0.1 });

  return (
    <section className="w-full bg-[#faf9f5] py-16 md:py-24" id="services">
      <div className="w-full px-5 md:px-10 lg:px-20">
        {/* Section Header */}
        <div
          ref={headerRef}
          className={`flex flex-col mb-12 max-w-2xl transition-all duration-700 ease-out ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#5b6146] mb-2">
            What We Do
          </span>
          <h2 className="font-['Playfair_Display'] text-[32px] md:text-[40px] text-[#090a08] leading-tight">
            Everything your business needs to show up better.
          </h2>
        </div>

        {/* Services Grid with Staggered Entrance & Card Lift on Hover */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8">
          {/* 01: NFC Products */}
          <div
            style={{ transitionDelay: '0ms' }}
            className={`md:col-span-6 bg-white p-7 lg:p-8 flex flex-col justify-between rounded-sm shadow-sm border border-[#c5c7c1]/40 card-lift-hover group transition-all duration-700 ease-out ${
              gridVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-[#c5c7c1]/60 mb-5">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-[#454843]">
                  01 / Hardware &amp; Touch
                </span>
                <span className="material-symbols-outlined text-[#5b6146] text-2xl nfc-pulse-icon group-hover:text-[#090a08]" aria-hidden="true">
                  contactless
                </span>
              </div>
              <h3 className="font-['Playfair_Display'] text-[26px] md:text-[28px] text-[#090a08] mb-2 font-medium group-hover:text-[#5b6146] transition-colors duration-200">
                NFC Products
              </h3>
              <p className="text-[15px] text-[#090a08] font-medium mb-2">
                Turn a simple tap into your next customer connection.
              </p>
              <p className="text-[13px] text-[#454843] mb-5 leading-relaxed">
                Precision-milled matte cards, timber Google Review stands, contactless credential exchange, and customized landing engines designed for rapid physical deployment.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="bg-[#efeeea] px-2.5 py-1 text-[11px] font-semibold text-[#454843] rounded-[1px] transition-colors group-hover:bg-[#e0e6c3]/60">
                  Digital Business Cards
                </span>
                <span className="bg-[#efeeea] px-2.5 py-1 text-[11px] font-semibold text-[#454843] rounded-[1px] transition-colors group-hover:bg-[#e0e6c3]/60">
                  Review Stands
                </span>
                <span className="bg-[#efeeea] px-2.5 py-1 text-[11px] font-semibold text-[#454843] rounded-[1px] transition-colors group-hover:bg-[#e0e6c3]/60">
                  vCard Auto-Sync
                </span>
              </div>
            </div>
            <a
              href="#nfc"
              onClick={() => onSelectService?.('NFC Products')}
              className="text-[14px] font-semibold text-[#090a08] flex items-center gap-1.5 hover:text-[#5b6146] transition-colors pt-2 cursor-pointer"
            >
              <span>Explore service</span>
              <span className="transition-transform duration-200 ease-out group-hover:translate-x-1.5">→</span>
            </a>
          </div>

          {/* 02: Web & App Development */}
          <div
            style={{ transitionDelay: '120ms' }}
            className={`md:col-span-6 bg-white p-7 lg:p-8 flex flex-col justify-between rounded-sm shadow-sm border border-[#c5c7c1]/40 card-lift-hover group transition-all duration-700 ease-out ${
              gridVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-[#c5c7c1]/60 mb-5">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-[#454843]">
                  02 / Engineering
                </span>
                <span className="material-symbols-outlined text-[#5b6146] text-2xl group-hover:text-[#090a08] transition-colors" aria-hidden="true">
                  code
                </span>
              </div>
              <h3 className="font-['Playfair_Display'] text-[26px] md:text-[28px] text-[#090a08] mb-2 font-medium group-hover:text-[#5b6146] transition-colors duration-200">
                Web &amp; App Development
              </h3>
              <p className="text-[15px] text-[#090a08] font-medium mb-2">
                Digital experiences designed around your business.
              </p>
              <p className="text-[13px] text-[#454843] mb-5 leading-relaxed">
                Bespoke high-performance company portals, responsive menu platforms, custom client dashboards, and interactive microsites engineered with modern front-end rigor.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="bg-[#efeeea] px-2.5 py-1 text-[11px] font-semibold text-[#454843] rounded-[1px] transition-colors group-hover:bg-[#e0e6c3]/60">
                  Custom Websites
                </span>
                <span className="bg-[#efeeea] px-2.5 py-1 text-[11px] font-semibold text-[#454843] rounded-[1px] transition-colors group-hover:bg-[#e0e6c3]/60">
                  Client Portals
                </span>
                <span className="bg-[#efeeea] px-2.5 py-1 text-[11px] font-semibold text-[#454843] rounded-[1px] transition-colors group-hover:bg-[#e0e6c3]/60">
                  Web Applications
                </span>
              </div>
            </div>
            <a
              href="#contact"
              onClick={() => onSelectService?.('Website Development')}
              className="text-[14px] font-semibold text-[#090a08] flex items-center gap-1.5 hover:text-[#5b6146] transition-colors pt-2 cursor-pointer"
            >
              <span>Explore service</span>
              <span className="transition-transform duration-200 ease-out group-hover:translate-x-1.5">→</span>
            </a>
          </div>

          {/* 03: Video & Content */}
          <div
            style={{ transitionDelay: '240ms' }}
            className={`md:col-span-6 bg-white p-7 lg:p-8 flex flex-col justify-between rounded-sm shadow-sm border border-[#c5c7c1]/40 card-lift-hover group transition-all duration-700 ease-out ${
              gridVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-[#c5c7c1]/60 mb-5">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-[#454843]">
                  03 / Production
                </span>
                <span className="material-symbols-outlined text-[#5b6146] text-2xl transition-all duration-300 group-hover:scale-110 group-hover:text-[#090a08]" aria-hidden="true">
                  movie_edit
                </span>
              </div>
              <h3 className="font-['Playfair_Display'] text-[26px] md:text-[28px] text-[#090a08] mb-2 font-medium group-hover:text-[#5b6146] transition-colors duration-200">
                Video &amp; Content
              </h3>
              <p className="text-[15px] text-[#090a08] font-medium mb-2">
                Make people stop scrolling.
              </p>
              <p className="text-[13px] text-[#454843] mb-6 leading-relaxed">
                Cinematic reels, architectural brand films, promotional product cuts, and event documentary content captured with deliberate editorial grading and sound design.
              </p>
            </div>
            <a
              href="#contact"
              onClick={() => onSelectService?.('Video Editing')}
              className="text-[14px] font-semibold text-[#090a08] flex items-center gap-1.5 hover:text-[#5b6146] transition-colors pt-2 cursor-pointer"
            >
              <span>Explore service</span>
              <span className="transition-transform duration-200 ease-out group-hover:translate-x-1.5">→</span>
            </a>
          </div>

          {/* 04: Social Media Management */}
          <div
            style={{ transitionDelay: '360ms' }}
            className={`md:col-span-6 bg-white p-7 lg:p-8 flex flex-col justify-between rounded-sm shadow-sm border border-[#c5c7c1]/40 card-lift-hover group transition-all duration-700 ease-out ${
              gridVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-[#c5c7c1]/60 mb-5">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-[#454843]">
                  04 / Consistency
                </span>
                <span className="material-symbols-outlined text-[#5b6146] text-2xl transition-all duration-300 group-hover:scale-110 group-hover:text-[#090a08]" aria-hidden="true">
                  dashboard_customize
                </span>
              </div>
              <h3 className="font-['Playfair_Display'] text-[26px] md:text-[28px] text-[#090a08] mb-2 font-medium group-hover:text-[#5b6146] transition-colors duration-200">
                Social Media Management
              </h3>
              <p className="text-[15px] text-[#090a08] font-medium mb-2">
                Stay consistent. Stay recognisable.
              </p>
              <p className="text-[13px] text-[#454843] mb-4 leading-relaxed">
                Curated architectural feed grids, intentional editorial cadence, high-touch community engagement strategies, and quarterly brand evolution roadmaps.
              </p>

              <div className="grid grid-cols-3 gap-2 mb-4 pt-1">
                <div className="bg-[#efeeea] p-2.5 text-center rounded-[1px] border border-[#c5c7c1]/40 transition-colors group-hover:bg-[#e0e6c3]/60">
                  <span className="font-['Playfair_Display'] text-[20px] font-semibold text-[#090a08] block">
                    <CountUp value="3.4x" duration={1800} />
                  </span>
                  <span className="text-[10px] uppercase tracking-wider text-[#454843] font-medium">
                    Tap Velocity
                  </span>
                </div>
                <div className="bg-[#efeeea] p-2.5 text-center rounded-[1px] border border-[#c5c7c1]/40 transition-colors group-hover:bg-[#e0e6c3]/60">
                  <span className="font-['Playfair_Display'] text-[20px] font-semibold text-[#090a08] block">
                    <CountUp value="98%" duration={1800} />
                  </span>
                  <span className="text-[10px] uppercase tracking-wider text-[#454843] font-medium">
                    vCard Save
                  </span>
                </div>
                <div className="bg-[#efeeea] p-2.5 text-center rounded-[1px] border border-[#c5c7c1]/40 transition-colors group-hover:bg-[#e0e6c3]/60">
                  <span className="font-['Playfair_Display'] text-[20px] font-semibold text-[#090a08] block">
                    <CountUp value="100%" duration={1800} />
                  </span>
                  <span className="text-[10px] uppercase tracking-wider text-[#454843] font-medium">
                    Uptime
                  </span>
                </div>
              </div>
            </div>
            <a
              href="#contact"
              onClick={() => onSelectService?.('Social Media')}
              className="text-[14px] font-semibold text-[#090a08] flex items-center gap-1.5 hover:text-[#5b6146] transition-colors pt-2 cursor-pointer"
            >
              <span>Explore service</span>
              <span className="transition-transform duration-200 ease-out group-hover:translate-x-1.5">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
