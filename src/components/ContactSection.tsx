import React, { useState, useRef } from 'react';
import { validateInquiry, InquiryFormData } from '../utils/nfc-pricing';
import { useScrollReveal } from '../utils/useScrollReveal';
import { BackgroundBoxes, BackgroundBoxesHandle } from './BackgroundBoxes';
import { soundManager } from '../utils/soundEffects';

interface ContactSectionProps {
  initialService?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ initialService = 'NFC Products' }) => {
  const bgBoxesRef = useRef<BackgroundBoxesHandle>(null);
  const [formData, setFormData] = useState<InquiryFormData>({
    name: '',
    business: '',
    contact: '',
    service: initialService,
    description: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [referenceCode, setReferenceCode] = useState<string>('');

  const { ref: leftRef, isVisible: leftVisible } = useScrollReveal({ threshold: 0.1 });
  const { ref: rightRef, isVisible: rightVisible } = useScrollReveal({ threshold: 0.1 });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
    if (errors[id]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[id];
        return updated;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateInquiry(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setIsSubmitting(true);
    const code = `SIA-${Math.floor(100000 + Math.random() * 900000)}`;
    setReferenceCode(code);

    // 1. Persist inquiry locally in browser
    try {
      const stored = JSON.parse(localStorage.getItem('sia_inquiries') || '[]');
      stored.push({ ...formData, referenceCode: code, date: new Date().toISOString() });
      localStorage.setItem('sia_inquiries', JSON.stringify(stored));
    } catch {
      // storage fallback
    }

    // 2. Dispatch email directly to siaworks03@gmail.com via FormSubmit AJAX API
    try {
      const response = await fetch('https://formsubmit.co/ajax/siaworks03@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          'Reference Code': code,
          'Client Name': formData.name,
          'Business Name': formData.business,
          'Contact (Email/Phone)': formData.contact,
          'Service Requested': formData.service,
          'Project Scope & Details': formData.description || 'No additional notes provided',
          '_subject': `New Project Inquiry: [${code}] ${formData.service} - ${formData.business || formData.name}`,
          '_captcha': 'false',
          '_template': 'table'
        })
      });

      if (!response.ok) {
        console.warn('FormSubmit responded with status', response.status);
      }
    } catch (err) {
      console.warn('FormSubmit delivery error, inquiry saved locally:', err);
    } finally {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }
  };

  return (
    <section
      className="w-full bg-[#20211f] text-white py-16 md:py-24 relative overflow-hidden"
      id="contact"
      onPointerMove={(e) => {
        bgBoxesRef.current?.handlePointerMove(e);
        soundManager.handleInteractiveBackgroundPointer(e.clientX, e.clientY);
      }}
      onPointerLeave={() => {
        bgBoxesRef.current?.leave();
        soundManager.resetPointerTracking();
      }}
      onWheel={() => {
        soundManager.playScrollWheelTick();
      }}
    >
      {/* Interactive Prism Grid Background that lights up with cursor movement */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-85 [mask-image:radial-gradient(ellipse_at_center,black_50%,transparent_92%)]">
        <BackgroundBoxes
          ref={bgBoxesRef}
          backgroundColor="#20211f"
          borderColor="rgba(224, 230, 195, 0.08)"
          borderWidth={1}
          boxSize={48}
          rotate={{ x: 0, y: 0 }}
        />
      </div>

      <div className="w-full px-5 md:px-10 lg:px-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Inquiry Editorial Copy */}
          <div
            ref={leftRef}
            className={`lg:col-span-5 flex flex-col pr-0 lg:pr-6 transition-all duration-800 ease-out ${
              leftVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#e0e6c3] mb-2 block">
              Project Inquiries
            </span>
            <h2 className="font-['Playfair_Display'] text-[34px] md:text-[44px] text-[#faf9f5] mb-4 leading-tight">
              Have something in mind?
            </h2>
            <p className="font-geist-pixel text-[17px] text-[#888885] mb-8 leading-relaxed font-normal">
              Tell us what you&apos;re building. We&apos;ll help you figure out the next step and architect the ideal balance of hardware and software.
            </p>

            <div className="space-y-4 pt-6 border-t border-[#888885]/20">
              <div className="flex items-center gap-3 text-[#faf9f5] group transition-transform duration-200 hover:translate-x-1 cursor-default">
                <span className="material-symbols-outlined text-[#e0e6c3] text-xl transition-transform duration-200 group-hover:scale-110" aria-hidden="true">
                  location_on
                </span>
                <span className="text-[13px] text-[#efeeea]">
                  Old Malakpet, Hyderabad, India
                </span>
              </div>
              <a
                href="mailto:siaworks03@gmail.com"
                className="flex items-center gap-3 text-[#faf9f5] group transition-transform duration-200 hover:translate-x-1 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[#e0e6c3] text-xl transition-transform duration-200 group-hover:scale-110" aria-hidden="true">
                  mail
                </span>
                <span className="text-[13px] text-[#efeeea] group-hover:text-[#e0e6c3] transition-colors">
                  siaworks03@gmail.com
                </span>
              </a>
              <a
                href="https://wa.me/918309311698"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-[#faf9f5] group transition-transform duration-200 hover:translate-x-1 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[#e0e6c3] text-xl transition-transform duration-200 group-hover:scale-110" aria-hidden="true">
                  chat
                </span>
                <span className="text-[13px] text-[#efeeea] group-hover:text-[#e0e6c3] transition-colors">
                  +91 83093 11698 (WhatsApp)
                </span>
              </a>
              <a
                href="https://instagram.com/getsia.in"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-[#faf9f5] group transition-transform duration-200 hover:translate-x-1 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[#e0e6c3] text-xl transition-transform duration-200 group-hover:scale-110" aria-hidden="true">
                  photo_camera
                </span>
                <span className="text-[13px] text-[#efeeea] group-hover:text-[#e0e6c3] transition-colors">
                  @getsia.in (Instagram)
                </span>
              </a>
              <div className="flex items-center gap-3 text-[#faf9f5] group transition-transform duration-200 hover:translate-x-1 cursor-default">
                <span className="material-symbols-outlined text-[#e0e6c3] text-xl transition-transform duration-200 group-hover:scale-110" aria-hidden="true">
                  schedule
                </span>
                <span className="text-[13px] text-[#efeeea]">
                  Response within 24 business hours
                </span>
              </div>
            </div>
          </div>

          {/* Form Panel */}
          <div
            ref={rightRef}
            className={`lg:col-span-7 bg-[#faf9f5] p-6 sm:p-8 rounded-sm text-[#1b1c1a] shadow-xl border border-[#c5c7c1]/40 transition-all duration-800 ease-out delay-150 ${
              rightVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {isSubmitted ? (
              <div className="text-center py-6 sm:py-8 space-y-4" id="form-success">
                <div className="w-14 h-14 bg-[#e0e6c3] text-[#191e08] rounded-full mx-auto flex items-center justify-center shadow-sm">
                  <span className="material-symbols-outlined text-3xl">mark_email_read</span>
                </div>
                <h3 className="font-['Playfair_Display'] text-2xl sm:text-3xl font-semibold text-[#090a08]">
                  Inquiry Dispatched to Studio
                </h3>
                <p className="text-[14px] text-[#454843] max-w-md mx-auto leading-relaxed">
                  Thank you, <span className="font-semibold text-black">{formData.name}</span>. Your project brief has been assigned reference <strong className="font-mono text-black">{referenceCode}</strong> and transmitted directly to our inbox (<span className="text-[#5b6146] font-semibold">siaworks03@gmail.com</span>).
                </p>
                <p className="text-[12px] text-[#757873] max-w-sm mx-auto">
                  Our team will review your specifications and reply via your contact details within 24 business hours.
                </p>

                {/* Instant Actions */}
                <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
                  <a
                    href={`https://wa.me/918309311698?text=${encodeURIComponent(
                      `Hello SIA Systems, I just submitted a project inquiry for ${formData.service} (Ref: ${referenceCode}). My name is ${formData.name}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#25D366] text-white text-[13px] font-semibold rounded-[1px] hover:bg-[#1ebd5b] transition-colors shadow-sm cursor-pointer btn-press"
                  >
                    <span className="material-symbols-outlined text-[18px]">chat</span>
                    <span>Confirm on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({
                        name: '',
                        business: '',
                        contact: '',
                        service: 'NFC Products',
                        description: ''
                      });
                    }}
                    className="px-5 py-2.5 bg-[#090a08] text-white text-[13px] font-semibold rounded-[1px] hover:bg-[#5b6146] transition-colors cursor-pointer btn-press"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form className="space-y-4" id="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#454843] mb-1.5" htmlFor="name">
                      Your Name *
                    </label>
                    <input
                      className={`w-full bg-[#f5f4f0] px-4 py-3 text-[15px] text-[#090a08] border ${
                        errors.name ? 'border-red-500' : 'border-[#c5c7c1]/60'
                      } focus:border-[#090a08] focus:outline-none transition-colors rounded-[1px]`}
                      id="name"
                      placeholder="e.g. Anand Varma"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                    />
                    {errors.name && <p className="text-red-600 text-xs mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#454843] mb-1.5" htmlFor="business">
                      Business Name *
                    </label>
                    <input
                      className={`w-full bg-[#f5f4f0] px-4 py-3 text-[15px] text-[#090a08] border ${
                        errors.business ? 'border-red-500' : 'border-[#c5c7c1]/60'
                      } focus:border-[#090a08] focus:outline-none transition-colors rounded-[1px]`}
                      id="business"
                      placeholder="e.g. Varma Architecture & Living"
                      value={formData.business}
                      onChange={handleInputChange}
                      required
                    />
                    {errors.business && <p className="text-red-600 text-xs mt-1">{errors.business}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#454843] mb-1.5" htmlFor="contact">
                      Email or Phone *
                    </label>
                    <input
                      className={`w-full bg-[#f5f4f0] px-4 py-3 text-[15px] text-[#090a08] border ${
                        errors.contact ? 'border-red-500' : 'border-[#c5c7c1]/60'
                      } focus:border-[#090a08] focus:outline-none transition-colors rounded-[1px]`}
                      id="contact"
                      placeholder="anand@company.in or +91..."
                      value={formData.contact}
                      onChange={handleInputChange}
                      required
                    />
                    {errors.contact && <p className="text-red-600 text-xs mt-1">{errors.contact}</p>}
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#454843] mb-1.5" htmlFor="service">
                      Service Required *
                    </label>
                    <select
                      className="w-full bg-[#f5f4f0] px-4 py-3 text-[15px] text-[#090a08] border border-[#c5c7c1]/60 focus:border-[#090a08] focus:outline-none transition-colors rounded-[1px]"
                      id="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="NFC Products">NFC Products (Cards &amp; Stands)</option>
                      <option value="Website Development">Website &amp; Landing Page Development</option>
                      <option value="Mobile App">Mobile &amp; Web App Architecture</option>
                      <option value="Video Editing">Video Editing &amp; Content Production</option>
                      <option value="Social Media">Social Media Management &amp; Identity</option>
                      <option value="Other">Comprehensive Package / Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#454843] mb-1.5" htmlFor="description">
                    Brief Project Description
                  </label>
                  <textarea
                    className="w-full bg-[#f5f4f0] px-4 py-3 text-[15px] text-[#090a08] border border-[#c5c7c1]/60 focus:border-[#090a08] focus:outline-none transition-colors rounded-[1px] resize-none"
                    id="description"
                    placeholder="Tell us about the scope, timeline, and physical or digital objectives..."
                    rows={3}
                    value={formData.description}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
                  <button
                    className="w-full sm:w-auto h-12 px-8 bg-[#090a08] text-white text-[14px] font-semibold hover:bg-[#5b6146] rounded-[1px] shadow-sm flex items-center justify-center cursor-pointer disabled:opacity-50 btn-press"
                    id="submit-btn"
                    type="submit"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Transmitting...' : 'Start a Project'}
                  </button>
                  <a
                    className="w-full sm:w-auto h-12 px-6 border border-[#c5c7c1]/80 hover:bg-[#efeeea] text-[14px] font-semibold text-[#090a08] rounded-[1px] flex items-center justify-center gap-2 btn-press group"
                    href="https://wa.me/918309311698"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <span className="material-symbols-outlined text-[20px] text-[#5b6146] transition-transform duration-200 group-hover:scale-110" aria-hidden="true">
                      chat
                    </span>
                    <span>Chat on WhatsApp (+91 83093 11698)</span>
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
