import React from 'react';
import { useScrollReveal } from '../utils/useScrollReveal';
import { CountUp } from './CountUp';

export const AboutStudioSection: React.FC = () => {
  const { ref: leftRef, isVisible: leftVisible } = useScrollReveal({ threshold: 0.1 });
  const { ref: rightRef, isVisible: rightVisible } = useScrollReveal({ threshold: 0.1 });

  return (
    <section className="w-full bg-[#efeeea] py-16 md:py-24 border-y border-[#c5c7c1]/50" id="about">
      <div className="w-full px-5 md:px-10 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Visual Studio Showcase */}
          <div
            ref={leftRef}
            className={`lg:col-span-6 relative transition-all duration-800 ease-out ${
              leftVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="relative rounded-sm overflow-hidden bg-[#e9e8e4] shadow-md border border-[#c5c7c1]/60 group">
              <img
                className="w-full h-[400px] md:h-[460px] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                alt="Architectural design studio workspace with material samples including milled aluminum, natural wood, stone samples, typography proofs, and clean lighting in an artisan workshop atmosphere."
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBJ7ADcgGcbBGqWczxDko8LO_StTMHmYHCMaWSZJd4LD4-q_Y-KH59K7zzZDZaBlJC6dZxB8FthDr9bID9WHenCXwSHIIC5kOB3CRGXuHKEmz5k5mNsWSy1p6yo_lbs2PdSPYiOp4YKULG8PjhPvefq6gFaxOOJUh9c4v87VK2A3_WDDxz75E9c6KLvU02xWVHwfbXOGkwbnUvunY_o_MoLQJRqYEp5MOwvrn6ou4VmhnSynRuctL58"
              />
            </div>
          </div>

          {/* Editorial Studio Manifesto */}
          <div
            ref={rightRef}
            className={`lg:col-span-6 flex flex-col lg:pl-6 transition-all duration-800 ease-out delay-150 ${
              rightVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#5b6146] mb-2 block">
              Studio Philosophy
            </span>
            <h2 className="font-['Playfair_Display'] text-[32px] md:text-[40px] text-[#090a08] mb-4 leading-tight">
              Small details. Thoughtful execution.
            </h2>
            <p className="text-[17px] md:text-[18px] text-[#454843] mb-4 leading-relaxed font-normal">
              We combine design, technology and practical thinking to create digital experiences that help businesses communicate clearly, connect with customers and grow their presence.
            </p>
            <p className="text-[15px] text-[#454843] mb-8 leading-relaxed font-normal">
              Operating from Hyderabad’s architectural innovation corridor, we see hardware not as passive plastic, but as an enduring point of connection. Our team pairs tactile physical craftsmanship with engineering discipline to craft tools that last.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-6 border-t border-[#c5c7c1]/60">
              <div className="group">
                <span className="font-['Playfair_Display'] text-[46px] md:text-[56px] text-[#090a08] block leading-none mb-1 transition-transform duration-300 group-hover:scale-105 origin-left">
                  <CountUp value="0.3s" duration={1800} />
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-widest text-[#454843]">
                  Average NFC Trigger Response
                </span>
              </div>
              <div className="group">
                <span className="font-['Playfair_Display'] text-[46px] md:text-[56px] text-[#090a08] block leading-none mb-1 transition-transform duration-300 group-hover:scale-105 origin-left">
                  <CountUp value="100%" duration={1800} />
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-widest text-[#454843]">
                  Custom Engineered Code
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
