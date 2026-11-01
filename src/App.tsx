import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TrustStatement } from './components/TrustStatement';
import { ServicesSection } from './components/ServicesSection';
import { NfcShowcaseSection } from './components/NfcShowcaseSection';
import { SelectedWorkSection } from './components/SelectedWorkSection';
import { AboutStudioSection } from './components/AboutStudioSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { CustomCursor } from './components/CustomCursor';
import { FloatingFaq } from './components/FloatingFaq';
import { ProjectData } from './data/content';
import { soundManager } from './utils/soundEffects';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);
  const [preselectedService, setPreselectedService] = useState<string>('NFC Products');

  // Global button click sound effect
  React.useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      // Trigger mechanical click sound on buttons, links, or role="button" elements
      const isInteractive = target.closest(
        'button, a, [role="button"], input[type="submit"], input[type="button"], .btn-press, .nav-pill'
      );

      if (isInteractive) {
        soundManager.playMouseClick();
      }
    };

    window.addEventListener('click', handleGlobalClick, { capture: true });
    return () => {
      window.removeEventListener('click', handleGlobalClick, { capture: true });
    };
  }, []);

  const handleSelectService = (serviceName: string) => {
    setPreselectedService(serviceName);
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#faf9f5] text-[#1b1c1a] font-['Manrope'] antialiased selection:bg-[#e0e6c3] selection:text-[#191e08] flex flex-col">
      {/* Minecraft-Style Pixel Cursor */}
      <CustomCursor />

      {/* Floating Curvy Header */}
      <Navbar />

      {/* Main Page Flow (pt-24 for fixed curved capsule header) */}
      <main className="w-full pt-20 md:pt-24 bg-[#faf9f5] flex-1">
        {/* SECTION 2 — HERO (Smooth scroll-driven 3D exploded view NFC card animation) */}
        <HeroSection
          onExploreServices={() => {
            const el = document.getElementById('services');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* SECTION 3 — TRUST AND VALUE STATEMENT */}
        <TrustStatement />

        {/* SECTION 4 — SERVICES */}
        <ServicesSection onSelectService={handleSelectService} />

        {/* SECTION 5 — FEATURED NFC PRODUCTS & LIVE PHONE DEMO */}
        <NfcShowcaseSection />

        {/* SECTION 6 — SELECTED WORK (PORTFOLIO) */}
        <SelectedWorkSection onSelectProject={(project) => setSelectedProject(project)} />

        {/* SECTION 7 — ABOUT THE AGENCY */}
        <AboutStudioSection />

        {/* SECTION 8 — FINAL CONTACT CTA */}
        <ContactSection initialService={preselectedService} />
      </main>

      {/* FOOTER */}
      <Footer />

      {/* MODAL 1: Full-Fidelity Uncropped Image & Project Showcase */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onNavigate={(project) => setSelectedProject(project)}
      />

      {/* Continuously Rotating 3D Glyph Tumbler Floating FAQ Button & Dialog */}
      <FloatingFaq />
    </div>
  );
}
