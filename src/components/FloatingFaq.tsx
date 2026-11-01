import React, { useState, useEffect, useMemo } from 'react';
import { GlyphTumbler } from './GlyphTumbler';

export interface FaqItem {
  id: string;
  category: string;
  service: string;
  question: string;
  answer: string;
}

export const FAQ_DATA: FaqItem[] = [
  // 1. NFC Cards
  {
    id: 'nfc-what',
    category: 'Hardware & NFC',
    service: 'NFC Cards',
    question: 'What is an NFC card and how does it work?',
    answer:
      'An NFC (Near Field Communication) business card contains a secure passive microchip. When tapped against any modern iPhone or Android smartphone (within 2–4 cm), it wirelessly transmits your contact details, portfolio, custom website, or social profiles directly to their browser—requiring zero apps or downloads.',
  },
  {
    id: 'nfc-updates',
    category: 'Hardware & NFC',
    service: 'NFC Cards',
    question: 'Can I update the link or information on my NFC card without reordering?',
    answer:
      'Yes! All SIA NFC cards feature dynamic cloud routing. You can update your phone number, social links, menu, portfolio, or Google review destination at any time through your digital portal without having to replace or reprint your physical card.',
  },
  {
    id: 'nfc-materials',
    category: 'Hardware & NFC',
    service: 'NFC Cards',
    question: 'What materials and finishes are available for NFC cards and stands?',
    answer:
      'We craft bespoke solutions in Matte Black Soft-Touch PVC, Brushed Stainless Steel, Aerospace Anodized Aluminum, Eco-Friendly Bamboo Wood, and Solid Milled Oak Plinths for Google Review counter stands, finished with high-precision laser engraving or UV print.',
  },

  // 2. Video Editing
  {
    id: 'video-editing-scope',
    category: 'Video Production',
    service: 'Video Editing',
    question: 'What types of video editing services do you provide?',
    answer:
      'We handle complete post-production for viral social media reels, YouTube long-form content, corporate brand films, interview series, and indie films (such as our independently produced short film "Regret"). Our workflow includes narrative pacing, sound design, audio mastering, dynamic subtitling, and cinematic color grading.',
  },
  {
    id: 'video-editing-turnaround',
    category: 'Video Production',
    service: 'Video Editing',
    question: 'What is your turnaround time and revision policy for video editing?',
    answer:
      'Short-form reels and TikTok/YouTube Shorts are typically turned around in 24–48 hours, while complex multi-camera or cinematic projects take 3–5 business days. Every project includes structured revision rounds with frame-accurate timestamp feedback.',
  },

  // 3. Website Design
  {
    id: 'web-design-tech',
    category: 'Web Engineering',
    service: 'Website Design',
    question: 'What technologies and frameworks do you build websites with?',
    answer:
      'We engineer bespoke, lightning-fast web applications using React, Next.js, TypeScript, Tailwind CSS, and headless architectures. Every website is built with mobile-first responsiveness, high Lighthouse performance scores, accessible design standards, and comprehensive search engine optimization (SEO) baked in.',
  },
  {
    id: 'web-design-features',
    category: 'Web Engineering',
    service: 'Website Design',
    question: 'Can you build interactive client portals, dynamic menus, or booking systems?',
    answer:
      'Yes. From digital restaurant menus with dietary filters to real-time client booking systems, customer portals, and e-commerce checkouts, we build custom web platforms tailored precisely to your operational workflow.',
  },

  // 4. App Design
  {
    id: 'app-design-process',
    category: 'UI/UX Design',
    service: 'App Design',
    question: 'What is your UI/UX design workflow for mobile applications?',
    answer:
      'We begin with user journey mapping and information architecture, moving into wireframes, high-fidelity Figma prototypes, and comprehensive design systems (design tokens, typography scales, iconography, interactive states). We adhere strictly to Apple iOS Human Interface Guidelines and Google Material Design 3.',
  },
  {
    id: 'app-design-platforms',
    category: 'UI/UX Design',
    service: 'App Design',
    question: 'Do you design apps for both iOS and Android?',
    answer:
      'Yes. We design cohesive, cross-platform interfaces that feel completely native on both iOS and Android, taking advantage of platform-specific gestures, haptics, navigation bars, and widget ecosystems.',
  },

  // 5. Software Design
  {
    id: 'software-design-architecture',
    category: 'Systems & Software',
    service: 'Software Design',
    question: 'What kind of custom software design and architecture do you build?',
    answer:
      'We architect end-to-end full-stack systems: internal workflow automation engines, intelligent document duplicate detection platforms (like Datara), healthcare management portals (Medit), and offline IoT monitoring networks (MineGuard). We handle database schemas, REST/GraphQL APIs, cloud infrastructure, and security.',
  },
  {
    id: 'software-design-offline',
    category: 'Systems & Software',
    service: 'Software Design',
    question: 'Can you design software that works completely offline or with custom hardware?',
    answer:
      'Yes, offline-first engineering is a core specialization of our studio. We have designed Bluetooth mesh communication applications (ResQ) for network outages, sub-surface IoT sensor telemetry for mining safety, and local caching protocols that sync seamlessly when connectivity resumes.',
  },

  // 6. Graphic Design
  {
    id: 'graphic-design-deliverables',
    category: 'Brand Identity',
    service: 'Graphic Design',
    question: 'What graphic design deliverables do you provide for brands?',
    answer:
      'We create full brand visual identities: vector logo design, cohesive typography systems, brand guidelines manuals, bespoke marketing collateral, physical packaging, presentation pitch decks, and digital social kits formatted for all modern platforms.',
  },
  {
    id: 'graphic-design-files',
    category: 'Brand Identity',
    service: 'Graphic Design',
    question: 'Do I get complete vector source files and commercial usage rights?',
    answer:
      'Yes, upon project completion you receive 100% intellectual property ownership along with complete source files (Figma, Adobe Illustrator AI, EPS, SVG, print-ready PDF, and optimized WebP/PNG formats).',
  },

  // 7. Social Media Management
  {
    id: 'social-media-management-scope',
    category: 'Digital Growth',
    service: 'Social Media Management',
    question: 'What is included in your Social Media Management service?',
    answer:
      'Our monthly retainers cover creative content strategy, visual feed aesthetics, reel production and pacing, strategic caption copywriting, hashtag and keyword research, community engagement, and scheduled multi-platform publishing (Instagram, LinkedIn, YouTube, X).',
  },
  {
    id: 'social-media-management-results',
    category: 'Digital Growth',
    service: 'Social Media Management',
    question: 'How do you measure engagement and audience growth?',
    answer:
      'We provide monthly transparent performance reports analyzing reach, 3-second hook retention rates, profile visits, vCard and website taps, follower velocity, and conversion attribution, continuously refining our editorial cadence based on real metrics.',
  },

  // 8. Promotional Videos & More
  {
    id: 'promo-video-commercials',
    category: 'Commercial Production',
    service: 'Promotional Videos & More',
    question: 'How do you structure commercial promotional videos and product teasers?',
    answer:
      'We focus on high-impact hooks designed to stop scrolling within the first 2 seconds. Using macro cinematography, dynamic 3D motion graphics, kinetic typography, and bespoke sound design, we highlight the unique tactile qualities and value proposition of your product or service.',
  },
  {
    id: 'promo-video-omnichannel',
    category: 'Commercial Production',
    service: 'Promotional Videos & More',
    question: 'Can you combine promotional videos with NFC cards and custom landing pages?',
    answer:
      'Yes—omnichannel synergy is our specialty. We frequently produce promotional launch videos that direct viewers to tap an NFC card or scan an interactive puck, landing on a custom web experience designed and hosted by our studio.',
  },
];

const SERVICE_CATEGORIES = [
  'All',
  'NFC Cards',
  'Video Editing',
  'Website Design',
  'App Design',
  'Software Design',
  'Graphic Design',
  'Social Media Management',
  'Promotional Videos & More',
] as const;

export const FloatingFaq: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedService, setSelectedService] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [isHovered, setIsHovered] = useState<boolean>(false);

  // Close on Escape key & manage body scroll
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Filter FAQ items by selected service category and search query
  const filteredFaqs = useMemo(() => {
    return FAQ_DATA.filter((item) => {
      const matchesService =
        selectedService === 'All' || item.service === selectedService;
      const matchesSearch =
        searchQuery.trim() === '' ||
        item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.service.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesService && matchesSearch;
    });
  }, [selectedService, searchQuery]);

  // Reset open item when category or search changes
  useEffect(() => {
    setOpenIndex(filteredFaqs.length > 0 ? 0 : null);
  }, [selectedService, searchQuery, filteredFaqs.length]);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      {/* Fixed Floating 3D FAQ Button - Clean rotating cube with floating shadow */}
      <aside
        className="fixed bottom-6 right-6 sm:bottom-7 sm:right-7 md:bottom-8 md:right-8 z-40 select-none group"
        aria-label="Frequently Asked Questions Trigger"
      >
        <div
          className="relative cursor-pointer transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-115 active:scale-95 flex items-center justify-center"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          role="button"
          tabIndex={0}
          onClick={() => setIsOpen(true)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setIsOpen(true);
            }
          }}
          aria-label="Open Frequently Asked Questions"
        >
          {/* Ambient ground shadow beneath the rotating cube */}
          <div
            className="absolute -bottom-1 sm:-bottom-1.5 left-1/2 -translate-x-1/2 w-9 sm:w-11 md:w-12 h-2.5 sm:h-3 bg-[#090a08]/30 rounded-[100%] blur-[5px] pointer-events-none transition-all duration-300 group-hover:w-12 group-hover:h-3.5 group-hover:bg-[#090a08]/40 group-hover:blur-[6px]"
            aria-hidden="true"
          />

          {/* 3D Spinning Cube with cast drop-shadow */}
          <div className="w-14 h-14 sm:w-16 sm:h-16 md:w-[68px] md:h-[68px] flex items-center justify-center pointer-events-auto [filter:drop-shadow(0_10px_16px_rgba(9,10,8,0.22))_drop-shadow(0_3px_6px_rgba(9,10,8,0.12))] transition-[filter] duration-300 group-hover:[filter:drop-shadow(0_16px_22px_rgba(9,10,8,0.30))_drop-shadow(0_6px_8px_rgba(9,10,8,0.16))]">
            <GlyphTumbler
              continuousRotate={true}
              rotateSpeed={22}
              isHovered={isHovered}
              cubeFill={0.88}
              drag={false}
              background="transparent"
              face={{
                fill: '#ffffff',
                edge: '#c5c7c1',
                edgeWidth: 1,
                radius: 1,
                inset: 1,
              }}
            />
          </div>
        </div>
      </aside>

      {/* Modal / Dialog Panel for FAQs */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#090a08]/45 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 md:p-6 animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
          aria-labelledby="faq-modal-title"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="relative w-full max-w-3xl bg-[#faf9f5] rounded-2xl md:rounded-3xl border border-[#c5c7c1]/70 shadow-[0_24px_64px_rgba(9,10,8,0.22)] flex flex-col max-h-[90vh] overflow-hidden animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="p-5 sm:p-7 pb-4 border-b border-[#c5c7c1]/30 bg-[#faf9f5]/90 backdrop-blur-md">
              <div className="flex items-start justify-between">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#e0e6c3]/60 text-[#40462f] text-[11px] font-bold tracking-wider uppercase mb-2 border border-[#5b6146]/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#5b6146]" />
                    Studio Knowledge Base
                  </div>
                  <h2
                    id="faq-modal-title"
                    className="font-['Playfair_Display'] text-2xl sm:text-3xl font-semibold text-[#090a08] tracking-tight"
                  >
                    Frequently Asked Questions
                  </h2>
                  <p className="text-xs sm:text-sm text-[#454843] mt-1 max-w-xl">
                    Answers covering our full suite of NFC products, video production, web engineering, mobile UI/UX, software systems, and branding.
                  </p>
                </div>

                {/* Close Button */}
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-[#454843] hover:text-[#090a08] hover:bg-[#eae8e0] transition-colors shrink-0 ml-3 cursor-pointer"
                  aria-label="Close FAQ dialog"
                >
                  <span className="material-symbols-outlined text-2xl">close</span>
                </button>
              </div>

              {/* Search & Filter Bar */}
              <div className="mt-4 flex flex-col gap-3">
                {/* Search Input */}
                <div className="relative w-full">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-[18px]">
                    search
                  </span>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search questions (e.g. materials, turnaround, offline, Figma, reels)..."
                    className="w-full pl-9 pr-8 py-2 bg-white rounded-lg border border-[#c5c7c1]/60 text-[13px] text-[#090a08] placeholder-[#757873] focus:outline-none focus:border-[#5b6146] focus:ring-1 focus:ring-[#5b6146]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black cursor-pointer text-xs"
                    >
                      ✕
                    </button>
                  )}
                </div>

                {/* Service Category Tabs (Horizontal Scrollable) */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-thin">
                  {SERVICE_CATEGORIES.map((cat) => {
                    const isSelected = selectedService === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setSelectedService(cat)}
                        className={`px-3 py-1 text-[11.5px] font-semibold rounded-full whitespace-nowrap transition-all duration-200 cursor-pointer ${
                          isSelected
                            ? 'bg-[#090a08] text-white shadow-sm'
                            : 'bg-white/80 text-[#454843] border border-[#c5c7c1]/50 hover:bg-[#eae8e0] hover:text-[#090a08]'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Modal Body: Expandable Accordion List */}
            <div className="p-5 sm:p-7 overflow-y-auto space-y-3 divide-y divide-[#c5c7c1]/20 flex-1">
              {filteredFaqs.length === 0 ? (
                <div className="py-10 text-center text-[#757873]">
                  <span className="material-symbols-outlined text-4xl mb-2 text-[#a5a8a1]">
                    help_center
                  </span>
                  <p className="text-sm font-medium text-[#090a08]">
                    No questions found matching your filter.
                  </p>
                  <p className="text-xs text-[#757873] mt-1">
                    Try searching for another keyword or switch category to &quot;All&quot;.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedService('All');
                      setSearchQuery('');
                    }}
                    className="mt-3 px-3 py-1.5 bg-[#090a08] text-white text-xs rounded-md font-semibold hover:bg-[#5b6146] transition-colors"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                filteredFaqs.map((item, index) => {
                  const isExpanded = openIndex === index;
                  return (
                    <div key={item.id} className={index > 0 ? 'pt-3' : ''}>
                      <button
                        type="button"
                        onClick={() => toggleAccordion(index)}
                        className="w-full flex items-start justify-between gap-4 text-left py-2 group cursor-pointer focus:outline-none"
                        aria-expanded={isExpanded}
                        aria-controls={`faq-answer-${item.id}`}
                      >
                        <div className="flex flex-col pr-2">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-[10px] font-bold text-[#5b6146] tracking-wider uppercase px-2 py-0.5 rounded-sm bg-[#e0e6c3]/50 border border-[#5b6146]/20">
                              {item.service}
                            </span>
                            <span className="text-[10px] font-medium text-[#757873]">
                              {item.category}
                            </span>
                          </div>
                          <span className="text-[15px] sm:text-base font-semibold text-[#090a08] group-hover:text-[#5b6146] transition-colors">
                            {item.question}
                          </span>
                        </div>
                        <div
                          className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 border border-[#c5c7c1]/50 text-[#090a08] transition-all duration-300 mt-1 ${
                            isExpanded
                              ? 'bg-[#20211f] text-white rotate-180 border-[#20211f]'
                              : 'bg-white group-hover:border-[#090a08]'
                          }`}
                        >
                          <span className="material-symbols-outlined text-lg leading-none">
                            expand_more
                          </span>
                        </div>
                      </button>

                      {isExpanded && (
                        <div
                          id={`faq-answer-${item.id}`}
                          className="mt-1.5 pb-2 text-[13.5px] sm:text-[14px] leading-relaxed text-[#454843] animate-in fade-in duration-200"
                        >
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>

            {/* Modal Footer CTA */}
            <div className="p-4 sm:p-6 border-t border-[#c5c7c1]/30 bg-[#f4f2ea]/80 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div>
                <span className="text-xs text-[#090a08] font-semibold block">
                  Have a specific project in mind?
                </span>
                <span className="text-[11px] text-[#555853]">
                  Our team responds within 24 hours with architectural estimates and design specs.
                </span>
              </div>
              <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
                <a
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-2 rounded-lg bg-[#20211f] text-white text-xs font-semibold hover:bg-[#5b6146] transition-colors cursor-pointer w-full sm:w-auto text-center btn-press"
                >
                  Start a Project
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default FloatingFaq;
