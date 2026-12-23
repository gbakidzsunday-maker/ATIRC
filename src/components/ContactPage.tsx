import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  Mail,
  MapPin,
  Phone,
  X,
} from 'lucide-react';

const COUNTRY_CODES = [
  { code: 'NG', dial: '+234', placeholder: '+234 000 000 0000' },
  { code: 'GH', dial: '+233', placeholder: '+233 000 000 000' },
  { code: 'KE', dial: '+254', placeholder: '+254 000 000 000' },
  { code: 'US', dial: '+1', placeholder: '+1 (555) 000-0000' },
  { code: 'GB', dial: '+44', placeholder: '+44 0000 000000' },
];

export const ContactPage: React.FC = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [countryCode, setCountryCode] = useState('NG');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [agreedPrivacy, setAgreedPrivacy] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const activeCountry =
    COUNTRY_CODES.find((c) => c.code === countryCode) ?? COUNTRY_CODES[0];

  useEffect(() => {
    if (!privacyOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPrivacyOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [privacyOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!firstName.trim() || !lastName.trim()) {
      setError('Please enter your first and last name.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!message.trim()) {
      setError('Please write a brief message so our team can assist you.');
      return;
    }
    if (!agreedPrivacy) {
      setError('Please agree to our privacy policy before sending your message.');
      return;
    }

    setSubmitted(true);
  };

  const resetForm = () => {
    setFirstName('');
    setLastName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setAgreedPrivacy(false);
    setError('');
    setSubmitted(false);
  };

  return (
    <div className="w-full bg-white">
      {/* Top Split Form + Portrait Section */}
      <section className="w-full max-w-[1220px] mx-auto px-4 sm:px-6 md:px-10 pt-8 sm:pt-12 lg:pt-16 pb-16 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,480px)_1fr] gap-10 lg:gap-14 xl:gap-20 items-stretch">
          {/* Left: Get in touch Form */}
          <div className="flex flex-col justify-center">
            <h1 className="font-sans font-bold text-[30px] sm:text-[36px] leading-[1.18] tracking-[-0.02em] text-[#101828]">
              Get in touch
            </h1>
            <p className="mt-2.5 sm:mt-3 font-sans font-normal text-[15px] sm:text-[16px] leading-[24px] text-[#667085]">
              Our friendly team would love to hear from you.
            </p>

            {submitted ? (
              <div className="mt-8 rounded-[14px] border border-[#b7f0cd] bg-[#e9fcf1] p-6 sm:p-8 flex flex-col items-start gap-3">
                <CheckCircle2 className="w-8 h-8 text-[#0b8a3e]" aria-hidden="true" />
                <h2 className="font-sans font-bold text-[20px] text-[#101828]">
                  Message received!
                </h2>
                <p className="font-sans text-[14.5px] leading-[22px] text-[#344054]">
                  Thank you, <span className="font-semibold">{firstName.trim()}</span>. Our
                  team will review your note and get back to you at{' '}
                  <span className="font-semibold break-all">{email.trim()}</span> soon.
                </p>
                <button
                  type="button"
                  onClick={resetForm}
                  className="mt-2 px-5 py-2.5 rounded-[8px] bg-[#f3212b] hover:bg-[#cf1c25] text-white font-sans font-semibold text-[14px] transition-colors cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-8 sm:mt-9 flex flex-col gap-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label
                      htmlFor="contact-first-name"
                      className="block font-sans font-medium text-[13.5px] leading-[20px] text-[#344054] mb-1.5"
                    >
                      First name
                    </label>
                    <input
                      id="contact-first-name"
                      type="text"
                      autoComplete="given-name"
                      value={firstName}
                      onChange={(e) => {
                        setFirstName(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="First name"
                      className="w-full h-[44px] sm:h-[46px] px-3.5 rounded-[8px] bg-white border border-[#d0d5dd] text-[14.5px] text-[#101828] placeholder:text-[#98a2b3] shadow-[0_1px_2px_rgba(16,24,40,0.05)] focus:outline-none focus:border-[#cf1c25] focus:ring-2 focus:ring-[#fee9ea] transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-last-name"
                      className="block font-sans font-medium text-[13.5px] leading-[20px] text-[#344054] mb-1.5"
                    >
                      Last name
                    </label>
                    <input
                      id="contact-last-name"
                      type="text"
                      autoComplete="family-name"
                      value={lastName}
                      onChange={(e) => {
                        setLastName(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="Last name"
                      className="w-full h-[44px] sm:h-[46px] px-3.5 rounded-[8px] bg-white border border-[#d0d5dd] text-[14.5px] text-[#101828] placeholder:text-[#98a2b3] shadow-[0_1px_2px_rgba(16,24,40,0.05)] focus:outline-none focus:border-[#cf1c25] focus:ring-2 focus:ring-[#fee9ea] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-sans font-medium text-[13.5px] leading-[20px] text-[#344054] mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="you@company.com"
                    className="w-full h-[44px] sm:h-[46px] px-3.5 rounded-[8px] bg-white border border-[#d0d5dd] text-[14.5px] text-[#101828] placeholder:text-[#98a2b3] shadow-[0_1px_2px_rgba(16,24,40,0.05)] focus:outline-none focus:border-[#cf1c25] focus:ring-2 focus:ring-[#fee9ea] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block font-sans font-medium text-[13.5px] leading-[20px] text-[#344054] mb-1.5"
                  >
                    Phone number
                  </label>
                  <div className="flex items-center h-[44px] sm:h-[46px] rounded-[8px] bg-white border border-[#d0d5dd] shadow-[0_1px_2px_rgba(16,24,40,0.05)] focus-within:border-[#cf1c25] focus-within:ring-2 focus-within:ring-[#fee9ea] transition-colors overflow-hidden">
                    <div className="relative h-full flex items-center shrink-0">
                      <select
                        aria-label="Country code"
                        value={countryCode}
                        onChange={(e) => setCountryCode(e.target.value)}
                        className="appearance-none h-full pl-3.5 pr-7 bg-transparent font-sans font-medium text-[14px] text-[#101828] focus:outline-none cursor-pointer"
                      >
                        {COUNTRY_CODES.map((c) => (
                          <option key={c.code} value={c.code}>
                            {c.code}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#667085]"
                        aria-hidden="true"
                      />
                    </div>
                    <input
                      id="contact-phone"
                      type="tel"
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={activeCountry.placeholder}
                      className="w-full h-full px-3 bg-transparent text-[14.5px] text-[#101828] placeholder:text-[#98a2b3] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-sans font-medium text-[13.5px] leading-[20px] text-[#344054] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Leave us a message..."
                    className="w-full px-3.5 py-3 rounded-[8px] bg-white border border-[#d0d5dd] text-[14.5px] leading-[22px] text-[#101828] placeholder:text-[#98a2b3] shadow-[0_1px_2px_rgba(16,24,40,0.05)] focus:outline-none focus:border-[#cf1c25] focus:ring-2 focus:ring-[#fee9ea] transition-colors resize-y min-h-[126px]"
                  />
                </div>

                <label className="inline-flex items-start gap-2.5 font-sans text-[13.5px] sm:text-[14px] leading-[20px] text-[#667085] cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={agreedPrivacy}
                    onChange={(e) => {
                      setAgreedPrivacy(e.target.checked);
                      if (error) setError('');
                    }}
                    className="mt-0.5 w-[16px] h-[16px] rounded-[4px] border border-[#d0d5dd] accent-[#f3212b] cursor-pointer shrink-0"
                  />
                  <span>
                    You agree to our friendly{' '}
                    <button
                      type="button"
                      onClick={() => setPrivacyOpen(true)}
                      className="underline underline-offset-2 text-[#475467] hover:text-[#cf1c25] cursor-pointer"
                    >
                      privacy policy
                    </button>
                    .
                  </span>
                </label>

                {error && (
                  <p role="alert" className="font-sans text-[13px] text-[#d92d20]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="mt-1 w-full h-[48px] sm:h-[52px] rounded-[8px] bg-[#f3212b] hover:bg-[#cf1c25] active:bg-[#a9161e] text-white font-sans font-semibold text-[15px] shadow-[0_1px_2px_rgba(16,24,40,0.05)] transition-colors cursor-pointer"
                >
                  Send message
                </button>
              </form>
            )}
          </div>

          {/* Right: Editorial Portrait */}
          <div className="relative w-full min-h-[380px] sm:min-h-[480px] lg:min-h-[600px] rounded-[6px] overflow-hidden bg-[#f2f4f7]">
            <img
              src="/assets/contact-portrait.jpg"
              alt="Smiling ATIRC team member"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
      </section>

      {/* Bottom Contact Info + Live Google Map Section */}
      <section className="w-full max-w-[1220px] mx-auto px-4 sm:px-6 md:px-10 pt-8 sm:pt-12 pb-20 sm:pb-28">
        <div className="mb-10 sm:mb-14">
          <p className="font-sans font-semibold text-[13.5px] leading-[20px] text-[#cf1c25] mb-2">
            Contact us
          </p>
          <h2 className="font-sans font-bold text-[30px] sm:text-[36px] leading-[1.18] tracking-[-0.02em] text-[#101828]">
            Get in touch
          </h2>
          <p className="mt-3 font-sans font-normal text-[15.5px] sm:text-[17px] leading-[26px] text-[#667085]">
            Our friendly team would love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(270px,380px)_1fr] gap-10 lg:gap-12 items-start">
          {/* Left: Email, Office, Phone */}
          <div className="space-y-9 sm:space-y-10">
            <div className="flex items-start gap-4">
              <span className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#fff1f1] text-[#b42318] flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" strokeWidth={1.85} aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-sans font-semibold text-[17px] leading-[24px] text-[#101828]">
                  Email
                </h3>
                <p className="mt-1 font-sans text-[14px] leading-[20px] text-[#667085]">
                  Our friendly team is here to help.
                </p>
                <a
                  href="mailto:info@atirc.org.ng"
                  className="mt-3 inline-block font-sans font-semibold text-[14.5px] text-[#101828] hover:text-[#cf1c25] transition-colors break-all"
                >
                  info@atirc.org.ng
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#fff1f1] text-[#b42318] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" strokeWidth={1.85} aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-sans font-semibold text-[17px] leading-[24px] text-[#101828]">
                  Office
                </h3>
                <p className="mt-1 font-sans text-[14px] leading-[20px] text-[#667085]">
                  Come say hello at our office HQ.
                </p>
                <p className="mt-3 font-sans font-semibold text-[14.5px] leading-[26px] text-[#101828]">
                  Moshood Abiola Polytechnic
                  <br />
                  Abeokuta, Ogun State
                  <br />
                  Nigeria
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#fff1f1] text-[#b42318] flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" strokeWidth={1.85} aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-sans font-semibold text-[17px] leading-[24px] text-[#101828]">
                  Phone
                </h3>
                <p className="mt-1 font-sans text-[14px] leading-[20px] text-[#667085]">
                  Mon-Fri from 8am to 5pm.
                </p>
                <a
                  href="tel:+2349045983176"
                  className="mt-3 inline-block font-sans font-semibold text-[14.5px] text-[#101828] hover:text-[#cf1c25] transition-colors"
                >
                  +234 904 598 3176
                </a>
              </div>
            </div>
          </div>

          {/* Right: Free Interactive Google Maps Embed pinned to MAPOLY Abeokuta */}
          <div className="w-full h-[340px] sm:h-[420px] lg:h-[460px] rounded-[8px] overflow-hidden border border-[#eaecf0] bg-[#f2f4f7] shadow-[0_8px_24px_rgba(16,24,40,0.06)]">
            <iframe
              title="ATIRC Office Location — Moshood Abiola Polytechnic, Abeokuta, Ogun State, Nigeria"
              src="https://maps.google.com/maps?q=Moshood+Abiola+Polytechnic,+Abeokuta,+Ogun+State,+Nigeria&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full border-0"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* Privacy Policy Modal */}
      {privacyOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[8px] flex items-center justify-center p-4 sm:p-6"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setPrivacyOpen(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-privacy-title"
            className="w-full max-w-[620px] max-h-[calc(100dvh-32px)] overflow-y-auto rounded-[16px] bg-white shadow-[0_24px_60px_rgba(0,0,0,0.22)] p-5 sm:p-8 flex flex-col gap-4"
          >
            <div className="flex items-center justify-between gap-4">
              <h2
                id="contact-privacy-title"
                className="font-serif text-[14px] sm:text-[15px] tracking-[0.05em] uppercase text-[#667085]"
              >
                ATIRC PRIVACY POLICY
              </h2>
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                aria-label="Close privacy policy modal"
                className="w-[38px] h-[38px] rounded-full border border-[#d0d5dd] hover:border-[#98a2b3] hover:bg-[#f9fafb] flex items-center justify-center text-[#101828] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-[18px] h-[18px]" strokeWidth={1.8} aria-hidden="true" />
              </button>
            </div>

            <div className="rounded-[8px] border border-[#e4e7ec] p-4 sm:p-5 max-h-[50dvh] sm:max-h-[360px] overflow-y-auto text-[13.5px] leading-[21px] text-[#344054] space-y-4">
              <h3 className="font-sans font-bold text-[15px] text-[#0a0a0a]">
                Privacy Policy
              </h3>
              <p>
                ATIRC uses the contact information you submit exclusively to respond to your
                inquiry, coordinate programme support, or follow up on partnership requests.
              </p>
              <p>
                We do not sell or rent your personal details to third parties. You may ask us
                to update or remove your inquiry details at any time by emailing{' '}
                <span className="font-medium text-[#101828]">info@atirc.org.ng</span>.
              </p>
            </div>

            <label className="inline-flex items-center gap-3 font-sans text-[14px] text-[#101828] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={agreedPrivacy}
                onChange={(e) => {
                  setAgreedPrivacy(e.target.checked);
                  if (e.target.checked && error) setError('');
                }}
                className="w-[18px] h-[18px] rounded-[4px] border border-[#d0d5dd] accent-[#f3212b] cursor-pointer shrink-0"
              />
              <span>I agree to the ATIRC Privacy Policy.</span>
            </label>
          </div>
        </div>
      )}
    </div>
  );
};
