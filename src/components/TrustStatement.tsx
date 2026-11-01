import React from 'react';
import { useScrollReveal } from '../utils/useScrollReveal';

export const TrustStatement: React.FC = () => {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.2 });

  return (
    <section className="w-full bg-[#faf9f5] py-16 md:py-20 border-b border-[#c5c7c1]/60">
      <div className="w-full px-5 md:px-10 lg:px-20">
        <div
          ref={ref}
          className={`max-w-4xl mx-auto text-center flex flex-col items-center transition-all duration-700 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <h2 className="font-['Playfair_Display'] text-[32px] sm:text-[40px] md:text-[46px] md:leading-[1.2] text-[#090a08] mb-4">
            Good design gets attention. <br className="hidden sm:inline" />
            Good digital experiences keep it.
          </h2>
          <p className="font-geist-pixel text-[17px] md:text-[18px] text-[#454843] max-w-2xl leading-relaxed font-normal">
            We bring products, technology and creative services together to help your business make a stronger, lasting impression across every physical touchpoint and handheld viewport.
          </p>
        </div>
      </div>
    </section>
  );
};
