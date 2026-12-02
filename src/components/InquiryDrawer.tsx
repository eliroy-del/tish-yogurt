import { useEffect, useState, type FormEvent } from 'react';
import { Check, X } from 'lucide-react';
import { tishYogurtConfig, type InquiryType } from '../data/tishYogurtData';

interface InquiryDrawerProps {
  isOpen: boolean;
  initialProduct?: string;
  onClose: () => void;
}

export function InquiryDrawer({ isOpen, initialProduct, onClose }: InquiryDrawerProps) {
  const { contact, products } = tishYogurtConfig;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [inquiryType, setInquiryType] = useState<InquiryType>('Tasting');
  const [selectedFlavor, setSelectedFlavor] = useState('All Three / Mixed Tasting');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setSelectedFlavor(initialProduct ?? 'All Three / Mixed Tasting');
      setSubmittedRef(null);
      setError('');
    }
  }, [initialProduct, isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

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
      setError('Please include a brief note about your inquiry.');
      return;
    }

    const referenceCode = `TY-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(referenceCode);
  };

  const handleResetAndClose = () => {
    setSubmittedRef(null);
    setName('');
    setEmail('');
    setMessage('');
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1C1B18]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="flex h-full w-full max-w-lg flex-col border-l border-[#DFDBD2] bg-[#F8F6F1] shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#DFDBD2] bg-white px-6 py-5">
          <div>
            <p className="text-xs font-medium text-[#243E2D]">Tish Yogurt Bottle Room</p>
            <h2
              id="inquiry-drawer-title"
              className="mt-0.5 font-serif text-xl font-normal text-[#1C1B18]"
            >
              Wholesale, Tasting &amp; Event Inquiries
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close inquiry drawer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#DFDBD2] bg-white text-[#1C1B18] transition-colors hover:border-[#243E2D] hover:text-[#243E2D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#243E2D]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Drawer Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {submittedRef ? (
            <div className="rounded-xl border border-[#DFDBD2] bg-white p-6">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#243E2D] text-[#F8F6F1]">
                <Check className="h-5 w-5" aria-hidden="true" />
              </div>

              <h3 className="mt-4 font-serif text-2xl font-normal text-[#1C1B18]">
                Inquiry received
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#46443E]">
                Thank you, {name}. Your {inquiryType.toLowerCase()} note regarding{' '}
                <span className="font-medium text-[#1C1B18]">{selectedFlavor}</span> has been
                logged with reference{' '}
                <span className="font-medium tabular-nums text-[#243E2D]">{submittedRef}</span>.
              </p>

              <dl className="mt-6 space-y-2 border-t border-[#EFECE5] pt-4 text-xs text-[#5E5B53]">
                <div className="flex justify-between gap-4">
                  <dt>Reply To</dt>
                  <dd className="font-medium text-[#1C1B18]">{email}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt>Inquiry Type</dt>
                  <dd className="font-medium text-[#1C1B18]">{inquiryType}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt>Flavor Focus</dt>
                  <dd className="font-medium text-[#1C1B18]">{selectedFlavor}</dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="inline-flex min-h-[42px] items-center justify-center rounded-md bg-[#243E2D] px-5 py-2 text-sm font-medium text-[#F8F6F1] transition-colors hover:bg-[#1A2F22]"
                >
                  Done
                </button>
                <button
                  type="button"
                  onClick={() => setSubmittedRef(null)}
                  className="inline-flex min-h-[42px] items-center justify-center rounded-md border border-[#DFDBD2] bg-white px-5 py-2 text-sm font-medium text-[#1C1B18] transition-colors hover:border-[#243E2D]"
                >
                  Send Another Note
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <p className="text-sm leading-relaxed text-[#46443E]">
                Tell us whether you are tasting for your own table, stocking a café or farm shop, or
                planning a morning event. We reply within one business day.
              </p>

              {error && (
                <div
                  role="alert"
                  className="rounded-md border border-[#B91C1C]/30 bg-[#FEF2F2] px-4 py-3 text-xs font-medium text-[#991B1B]"
                >
                  {error}
                </div>
              )}

              <div>
                <span className="block text-xs font-medium text-[#1C1B18]">Inquiry Type</span>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {contact.inquiryTypes.map((type) => {
                    const active = inquiryType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setInquiryType(type)}
                        className={`min-h-[40px] rounded-md border px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                          active
                            ? 'border-[#243E2D] bg-[#243E2D] text-[#F8F6F1]'
                            : 'border-[#DFDBD2] bg-white text-[#46443E] hover:border-[#243E2D] hover:text-[#1C1B18]'
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label htmlFor="inquiry-name" className="block text-xs font-medium text-[#1C1B18]">
                  Full Name
                </label>
                <input
                  id="inquiry-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Clara Bennett"
                  className="mt-1.5 w-full rounded-md border border-[#CFCAC0] bg-white px-3.5 py-2.5 text-sm text-[#1C1B18] placeholder:text-[#8E8A80] focus:border-[#243E2D] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="inquiry-email" className="block text-xs font-medium text-[#1C1B18]">
                  Email Address
                </label>
                <input
                  id="inquiry-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="clara@farmshop.co"
                  className="mt-1.5 w-full rounded-md border border-[#CFCAC0] bg-white px-3.5 py-2.5 text-sm text-[#1C1B18] placeholder:text-[#8E8A80] focus:border-[#243E2D] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="inquiry-flavor" className="block text-xs font-medium text-[#1C1B18]">
                  Bottle Profile Focus
                </label>
                <select
                  id="inquiry-flavor"
                  value={selectedFlavor}
                  onChange={(e) => setSelectedFlavor(e.target.value)}
                  className="mt-1.5 w-full rounded-md border border-[#CFCAC0] bg-white px-3.5 py-2.5 text-sm text-[#1C1B18] focus:border-[#243E2D] focus:outline-none"
                >
                  <option value="All Three / Mixed Tasting">All Three / Mixed Tasting</option>
                  {products.map((product) => (
                    <option key={product.id} value={product.name}>
                      {product.name} ({product.subtitle})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="inquiry-message"
                  className="block text-xs font-medium text-[#1C1B18]"
                >
                  Message &amp; Estimated Bottle Count
                </label>
                <textarea
                  id="inquiry-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share preferred delivery days, tasting notes questions, or event date..."
                  className="mt-1.5 w-full rounded-md border border-[#CFCAC0] bg-white px-3.5 py-2.5 text-sm text-[#1C1B18] placeholder:text-[#8E8A80] focus:border-[#243E2D] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#243E2D] px-6 py-3 text-sm font-medium text-[#F8F6F1] transition-colors duration-150 hover:bg-[#1A2F22] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#243E2D]"
              >
                Send Inquiry
              </button>

              <div className="border-t border-[#DFDBD2] pt-4 text-xs text-[#5E5B53]">
                <p>
                  Direct creamery desk: <span className="text-[#1C1B18]">{contact.email}</span> ·{' '}
                  <span className="tabular-nums text-[#1C1B18]">{contact.phone}</span>
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
