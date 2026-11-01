import React, { useState } from 'react';

export const Footer: React.FC = () => {
  const [activeModal, setActiveModal] = useState<string | null>(null);

  return (
    <>
      {/* SECTION 10 — SECTION FOOTER NOTE */}
      <section className="w-full bg-[#f5f4f0] py-6 border-t border-[#c5c7c1]/60">
        <div className="w-full px-5 md:px-10 lg:px-20 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <span className="font-['Playfair_Display'] text-[20px] font-semibold text-[#090a08]">
            SIA
          </span>
          <p className="text-[13px] text-[#454843]">
            Thoughtfully made for businesses moving forward. Designed in Hyderabad.
          </p>
          <div className="flex items-center gap-6">
            <a
              className="text-[11px] font-semibold uppercase tracking-wider text-[#454843] hover:text-[#090a08] transition-all duration-200 hover:-translate-y-0.5"
              href="https://instagram.com/getsia.in"
              target="_blank"
              rel="noopener noreferrer"
            >
              @getsia.in
            </a>
            <a
              className="text-[11px] font-semibold uppercase tracking-wider text-[#454843] hover:text-[#090a08] transition-all duration-200 hover:-translate-y-0.5"
              href="https://wa.me/918309311698"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp (+91 83093 11698)
            </a>
            <a
              className="text-[11px] font-semibold uppercase tracking-wider text-[#454843] hover:text-[#090a08] transition-all duration-200 hover:-translate-y-0.5"
              href="mailto:siaworks03@gmail.com"
            >
              Email
            </a>
          </div>
        </div>
      </section>

      {/* MAIN FOOTER */}
      <footer className="w-full bg-[#f5f4f0] border-t border-[#c5c7c1]/40">
        <div className="w-full px-5 md:px-10 lg:px-20 py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10">
            {/* Column 1: SIA Systems */}
            <div className="md:col-span-3 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <span className="font-['Playfair_Display'] text-[24px] font-semibold text-[#090a08]">
                  SIA Systems
                </span>
                <p className="text-[13px] text-[#454843] max-w-sm leading-relaxed font-normal">
                  Crafting tactile NFC solutions and resilient digital infrastructure for enterprises across Hyderabad and beyond.
                </p>
              </div>
            </div>

            {/* Column 2: Team Members */}
            <div className="md:col-span-5 space-y-3">
              <h4 className="text-[11px] font-bold uppercase tracking-widest text-[#090a08]">
                TEAM MEMBERS
              </h4>

              {/* Founders */}
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#5b6146] block">
                  FOUNDERS
                </span>
                <ul className="space-y-1 text-[12px]">
                  <li className="whitespace-nowrap overflow-hidden text-ellipsis">
                    <a
                      href="https://www.linkedin.com/in/mohammad-affan-uddin-27a9762a5/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#5b6146] transition-colors inline"
                    >
                      <span className="font-bold text-[#090a08]">MD Affan Uddin</span>
                      <span className="font-normal text-[#454843]"> — Co-founder &amp; Developer</span>
                    </a>
                  </li>
                  <li className="whitespace-nowrap overflow-hidden text-ellipsis">
                    <a
                      href="https://www.instagram.com/mr.calmx/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#5b6146] transition-colors inline"
                    >
                      <span className="font-bold text-[#090a08]">Mohd Shoeb Iqbal</span>
                      <span className="font-normal text-[#454843]"> — Co-founder, Video Editor, Graphic Designer &amp; Animator</span>
                    </a>
                  </li>
                  <li className="whitespace-nowrap overflow-hidden text-ellipsis">
                    <a
                      href="https://www.linkedin.com/in/syed-asim-izaan-5368a23a6/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#5b6146] transition-colors inline"
                    >
                      <span className="font-bold text-[#090a08]">Syed Asim Izaan</span>
                      <span className="font-normal text-[#454843]"> — Co-founder &amp; Developer</span>
                    </a>
                  </li>
                </ul>
              </div>

              {/* Team */}
              <div className="space-y-1.5 pt-2 border-t border-[#c5c7c1]/40">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#5b6146] block">
                  TEAM
                </span>
                <ul className="space-y-1 text-[12px]">
                  <li className="whitespace-nowrap overflow-hidden text-ellipsis">
                    <span className="font-bold text-[#090a08]">Wasif Hussain</span>
                    <span className="font-normal text-[#454843]"> — Part-time Developer</span>
                  </li>
                  <li className="whitespace-nowrap overflow-hidden text-ellipsis">
                    <a
                      href="https://www.linkedin.com/in/azeem-ishan-8a68b4394/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#5b6146] transition-colors inline"
                    >
                      <span className="font-bold text-[#090a08]">Azeem Ishan</span>
                      <span className="font-normal text-[#454843]"> — Part-time UI/UX/Graphics &amp; Frontend Developer</span>
                    </a>
                  </li>
                  <li className="whitespace-nowrap overflow-hidden text-ellipsis">
                    <a
                      href="https://www.instagram.com/inamul.khaliq/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#5b6146] transition-colors inline"
                    >
                      <span className="font-bold text-[#090a08]">Inam ul Khaliq</span>
                      <span className="font-normal text-[#454843]"> — Part-time Influencer &amp; Content Creator (18k family)</span>
                    </a>
                  </li>
                  <li className="whitespace-nowrap overflow-hidden text-ellipsis">
                    <span className="font-bold text-[#090a08]">Ashfaq Ahmed</span>
                    <span className="font-normal text-[#454843]"> — Part-time Frontend Developer</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Column 3: Services */}
            <div className="md:col-span-2 space-y-3">
              <h4 className="text-[11px] font-bold uppercase tracking-widest text-[#090a08]">
                SERVICES
              </h4>
              <ul className="space-y-1 text-[13px] font-normal text-[#454843]">
                <li className="py-0.5 hover:text-[#090a08] transition-colors">NFC Cards</li>
                <li className="py-0.5 hover:text-[#090a08] transition-colors">Video Editing</li>
                <li className="py-0.5 hover:text-[#090a08] transition-colors">Website Design</li>
                <li className="py-0.5 hover:text-[#090a08] transition-colors">App Design</li>
                <li className="py-0.5 hover:text-[#090a08] transition-colors">Software Design</li>
                <li className="py-0.5 hover:text-[#090a08] transition-colors">Graphic Design</li>
                <li className="py-0.5 hover:text-[#090a08] transition-colors">Social Media Management</li>
                <li className="py-0.5 hover:text-[#090a08] transition-colors text-[#5b6146]">
                  Promotional Videos &amp; More
                </li>
              </ul>
            </div>

            {/* Column 4: Inquiries */}
            <div className="md:col-span-2 space-y-3">
              <h4 className="text-[11px] font-bold uppercase tracking-widest text-[#090a08]">
                INQUIRIES
              </h4>
              <div className="space-y-1.5 text-[13px] text-[#454843]">
                <p>Old Malakpet, Hyderabad, Telangana, India</p>
                <a
                  href="mailto:siaworks03@gmail.com"
                  className="text-[#090a08] font-medium hover:text-[#5b6146] transition-colors block"
                >
                  siaworks03@gmail.com
                </a>
                <a
                  href="https://wa.me/918309311698"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#090a08] transition-colors block"
                >
                  +91 83093 11698 (WhatsApp)
                </a>
                <a
                  href="https://instagram.com/getsia.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#090a08] transition-colors block"
                >
                  @getsia.in (Instagram)
                </a>
              </div>
            </div>
          </div>

          {/* Copyright and Legal Notice */}
          <div className="mt-12 pt-6 border-t border-[#c5c7c1]/60 flex flex-col md:flex-row items-center justify-between gap-4">
            <span className="text-[13px] text-[#454843]">
              © 2026 SIA NFC &amp; Web Services. All rights reserved.
            </span>
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => setActiveModal('privacy')}
                className="text-[11px] font-semibold text-[#454843] hover:text-[#090a08] transition-colors nav-link-animated cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setActiveModal('terms')}
                className="text-[11px] font-semibold text-[#454843] hover:text-[#090a08] transition-colors nav-link-animated cursor-pointer"
              >
                Terms and Conditions
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Legal Dialog */}
      {activeModal && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 md:p-8 relative border border-[#c5c7c1] shadow-2xl">
            <button
              type="button"
              onClick={() => setActiveModal(null)}
              className="absolute top-4 right-4 text-[#757873] hover:text-black p-1"
              aria-label="Close modal"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
            <h3 className="font-['Playfair_Display'] text-xl font-semibold mb-4 text-[#090a08]">
              {activeModal === 'privacy' && 'Privacy & Cryptographic Policy'}
              {activeModal === 'terms' && 'Terms and Conditions'}
              {activeModal === 'hardware' && 'Hardware Compliance & Certification'}
            </h3>

            {activeModal === 'terms' ? (
              <ol className="space-y-3 text-sm text-[#454843] leading-relaxed mb-6 list-decimal pl-5">
                <li>50% advance payment is required to start any project.</li>
                <li>Remaining payment must be cleared before final delivery.</li>
                <li>Maximum 2–3 minor revisions are included.</li>
                <li>Additional changes or features will incur extra charges.</li>
                <li>Clients must verify all details, links and QR codes before approval.</li>
                <li>Customised products cannot be cancelled once production begins.</li>
                <li>Delivery timelines depend on project complexity and client approvals.</li>
                <li>Domain, hosting and third-party subscription charges are extra unless specified.</li>
                <li>SIA is not responsible for incorrect information provided by clients or third-party service failures.</li>
                <li>Defective products will be reviewed for replacement under the applicable warranty policy.</li>
              </ol>
            ) : (
              <p className="text-sm text-[#454843] leading-relaxed mb-6">
                {activeModal === 'privacy' &&
                  'SIA does not store personal customer identifier records on unencrypted contactless chips. All dynamic destination endpoints are routed through SSL/TLS 1.3 encrypted proxies with optional NTAG424 rotating DNA tokens.'}
                {activeModal === 'hardware' &&
                  'All SIA NFC products comply with ISO/IEC 14443 Type A standards, operating at 13.56 MHz carrier frequency with magnetic field read ranges between 2.5cm to 4.5cm on modern iOS and Android NFC receivers.'}
              </p>
            )}

            <div className="flex justify-end pt-2 border-t border-[#c5c7c1]/40">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="px-5 py-2.5 bg-[#090a08] text-white text-xs font-semibold rounded hover:bg-[#5b6146] transition-colors cursor-pointer"
              >
                Acknowledge
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
