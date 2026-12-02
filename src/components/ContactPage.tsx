import { useState, type FormEvent } from 'react';
import { ArrowLeft, Check, Mail, Phone } from 'lucide-react';
import { tishYogurtConfig } from '../data/tishYogurtData';

interface ContactPageProps {
  onBackHome: () => void;
}

export function ContactPage({ onBackHome }: ContactPageProps) {
  const { contact } = tishYogurtConfig;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setError('');

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setError('Please enter your name.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (trimmedMessage.length < 8) {
      setError('Please include a brief message.');
      return;
    }

    const referenceCode = `TY-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(referenceCode);
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setError('');
  };

  return (
    <section
      aria-label="Contact Tish Yogurt"
      className="min-h-[calc(100vh-4rem)] border-b border-[#231B16]/10 bg-[#FAF4EF]"
    >
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-[#5C4E46] transition-colors duration-150 hover:text-[#231B16] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#231B16]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </button>

        <div className="mt-6 grid grid-cols-1 items-start gap-10 lg:mt-8 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Direct Contact Information */}
          <div className="lg:col-span-5">
            <h1
              className="font-serif font-normal tracking-tight text-[#231B16]"
              style={{
                fontSize: 'clamp(2.25rem, 4.4vw, 3.75rem)',
                lineHeight: 1.02,
                textWrap: 'balance',
              }}
            >
              Get in touch
            </h1>

            <p className="mt-4 max-w-md text-base leading-relaxed text-[#4C4039]">
              Have a question, wholesale inquiry, or feedback? Reach us directly by
              phone or email, or send a note using the form. We respond within one
              business day.
            </p>

            <dl className="mt-8 divide-y divide-[#231B16]/12 border-y border-[#231B16]/12">
              <div className="py-5">
                <dt className="flex items-center gap-2 text-xs font-medium tracking-[0.08em] uppercase text-[#5C4E46]">
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Phone</span>
                </dt>
                <dd className="mt-1.5">
                  <a
                    href={`tel:${contact.phone}`}
                    className="text-lg font-medium tabular-nums text-[#231B16] underline decoration-[#231B16]/25 underline-offset-4 transition-colors hover:decoration-[#231B16]"
                  >
                    {contact.phone}
                  </a>
                </dd>
              </div>

              <div className="py-5">
                <dt className="flex items-center gap-2 text-xs font-medium tracking-[0.08em] uppercase text-[#5C4E46]">
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Email</span>
                </dt>
                <dd className="mt-1.5">
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-lg font-medium text-[#231B16] underline decoration-[#231B16]/25 underline-offset-4 transition-colors hover:decoration-[#231B16]"
                  >
                    {contact.email}
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#231B16]/12 bg-white p-6 shadow-sm sm:p-8">
              {submittedRef ? (
                <div>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#2B1F19] text-[#FAF6F0]">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <h2 className="mt-4 font-serif text-2xl font-normal text-[#231B16]">
                    Message received
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#4C4039]">
                    Thank you, {name}. Your message has been logged with reference{' '}
                    <span className="font-medium tabular-nums text-[#231B16]">
                      {submittedRef}
                    </span>
                    . We will reply shortly.
                  </p>

                  <dl className="mt-6 space-y-2 border-t border-[#231B16]/10 pt-4 text-xs text-[#5C4E46]">
                    <div className="flex justify-between gap-4">
                      <dt>Reply To</dt>
                      <dd className="font-medium text-[#231B16]">{email}</dd>
                    </div>
                    {phone.trim() && (
                      <div className="flex justify-between gap-4">
                        <dt>Phone</dt>
                        <dd className="font-medium tabular-nums text-[#231B16]">
                          {phone}
                        </dd>
                      </div>
                    )}
                  </dl>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={onBackHome}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#2B1F19] px-6 py-2.5 text-sm font-medium text-[#FAF6F0] transition-colors hover:bg-[#19120E]"
                    >
                      Back to Home
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#231B16]/20 bg-white px-6 py-2.5 text-sm font-medium text-[#231B16] transition-colors hover:border-[#231B16]"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div>
                    <h2 className="font-serif text-2xl font-normal text-[#231B16]">
                      Send a message
                    </h2>
                    <p className="mt-1 text-sm text-[#5C4E46]">
                      Leave your details below and our team will reach right back out.
                    </p>
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="rounded-md border border-[#B91C1C]/30 bg-[#FEF2F2] px-4 py-3 text-xs font-medium text-[#991B1B]"
                    >
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-[#231B16]"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Clara Bennett"
                        className="mt-1.5 w-full rounded-md border border-[#CFCAC0] bg-white px-3.5 py-2.5 text-sm text-[#231B16] placeholder:text-[#8E8A80] focus:border-[#2B1F19] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-medium text-[#231B16]"
                      >
                        Phone Number (optional)
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="055 777 9230"
                        className="mt-1.5 w-full rounded-md border border-[#CFCAC0] bg-white px-3.5 py-2.5 text-sm text-[#231B16] placeholder:text-[#8E8A80] focus:border-[#2B1F19] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#231B16]"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="clara@farmshop.co"
                      className="mt-1.5 w-full rounded-md border border-[#CFCAC0] bg-white px-3.5 py-2.5 text-sm text-[#231B16] placeholder:text-[#8E8A80] focus:border-[#2B1F19] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-[#231B16]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your message here..."
                      className="mt-1.5 w-full rounded-md border border-[#CFCAC0] bg-white px-3.5 py-2.5 text-sm text-[#231B16] placeholder:text-[#8E8A80] focus:border-[#2B1F19] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-[#2B1F19] px-6 py-3 text-sm font-medium text-[#FAF6F0] transition-colors duration-150 hover:bg-[#19120E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B1F19]"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
