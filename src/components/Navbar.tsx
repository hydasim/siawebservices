import React, { useState } from 'react';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [logoImgError, setLogoImgError] = useState<boolean>(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none flex flex-col items-center pt-3 sm:pt-4 px-3 sm:px-6 md:px-8">
      {/* Permanent Apple-Style Floating Curved Glass Capsule */}
      <div className="pointer-events-auto flex items-center justify-between w-full max-w-5xl xl:max-w-6xl h-16 px-4 sm:px-6 lg:px-8 rounded-full bg-[#faf9f5]/85 backdrop-blur-xl border border-[#c5c7c1]/60 shadow-[0_12px_36px_rgba(9,10,8,0.08),0_2px_8px_rgba(9,10,8,0.04)]">
        {/* Logo and Brand Title */}
        <a
          href="#"
          className="flex items-center gap-3.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-black shrink-0"
        >
          {!logoImgError ? (
            <img
              alt="SIA Wordmark Logo"
              className="w-auto h-7.5 object-contain transition-transform duration-200 group-hover:scale-105"
              src="https://lh3.googleusercontent.com/aida/AEtjO1WPSoiP3pKYI3_JJNSlDWaIQ1xSpaZCCufvzlc5J8ujGf9GysElmx5Shnmd9oXvbE80LU6wOhD1F11LzBxY7TPurQjTiXavuKngZZvz3M7DUqqA5Pi4tL2Q2BijAmvkQUZHN_dTVnki-IftK7mWFF_ahRZ78Ijw_NpeWXEX-zQNyp3-URroGGGG9FOxp6KzIRtKWTY4HeFZ2rrMgrZ7Cne2MfxyRVCyvBwLIy6l6n5F72wBend1vRSf9YQ"
              onError={() => setLogoImgError(true)}
            />
          ) : (
            <span className="font-['Playfair_Display'] font-semibold tracking-wider text-[#090a08] text-xl">
              SIA
            </span>
          )}
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8" aria-label="Main Navigation">
          <a
            href="#services"
            className="text-[13.5px] font-semibold text-[#454843] hover:text-[#090a08] nav-link-animated py-1"
          >
            Services
          </a>
          <a
            href="#nfc"
            className="text-[13.5px] font-semibold text-[#454843] hover:text-[#090a08] nav-link-animated py-1"
          >
            NFC Products
          </a>
          <a
            href="#work"
            className="text-[13.5px] font-semibold text-[#454843] hover:text-[#090a08] nav-link-animated py-1"
          >
            Work
          </a>
          <a
            href="#about"
            className="text-[13.5px] font-semibold text-[#454843] hover:text-[#090a08] nav-link-animated py-1"
          >
            About
          </a>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <a
            href="#contact"
            className="bg-[#20211f] text-white hover:bg-[#5b6146] font-semibold flex items-center justify-center shadow-sm btn-press cursor-pointer h-9 px-4 text-[13px] rounded-full transition-colors duration-200"
          >
            Start a Project
          </a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="md:hidden w-9 h-9 flex items-center justify-center text-[#1b1c1a]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
            aria-expanded={mobileMenuOpen}
          >
            <span className="material-symbols-outlined text-2xl">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden pointer-events-auto mt-2.5 w-full max-w-sm sm:max-w-md mx-auto rounded-2xl bg-[#faf9f5]/95 backdrop-blur-2xl border border-[#c5c7c1]/60 shadow-2xl px-5 py-4 space-y-3 animate-in fade-in zoom-in-95 duration-200">
          <a
            href="#services"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-[15px] font-semibold text-[#1b1c1a] border-b border-[#c5c7c1]/20"
          >
            Services
          </a>
          <a
            href="#nfc"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-[15px] font-semibold text-[#1b1c1a] border-b border-[#c5c7c1]/20"
          >
            NFC Products &amp; Hardware
          </a>
          <a
            href="#work"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-[15px] font-semibold text-[#1b1c1a] border-b border-[#c5c7c1]/20"
          >
            Selected Work
          </a>
          <a
            href="#about"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-[15px] font-semibold text-[#1b1c1a] border-b border-[#c5c7c1]/20"
          >
            Studio Philosophy
          </a>
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-[15px] font-semibold text-[#5b6146] flex items-center justify-between"
          >
            <span>Start a Project</span>
            <span>→</span>
          </a>
        </div>
      )}
    </header>
  );
};

export default Navbar;
