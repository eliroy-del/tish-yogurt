import { tishYogurtConfig } from '../data/tishYogurtData';

interface FooterProps {
  onNavigateHome: () => void;
  onOpenContact: () => void;
}

export function Footer({ onNavigateHome, onOpenContact }: FooterProps) {
  const { brand, footer, contact } = tishYogurtConfig;

  return (
    <footer className="bg-[#F8F6F1] text-[#5E5B53]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-[#DFDBD2] pb-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <a
              href="#top"
              onClick={(event) => {
                event.preventDefault();
                onNavigateHome();
              }}
              style={{ fontFamily: "'Lemon', serif" }}
              className="text-xl font-medium tracking-tight text-[#1C1B18]"
            >
              {brand.name}
            </a>
            <p
              style={{
                fontFamily: "'Lemonada', sans-serif",
                fontSize: '11px',
                width: '234px',
              }}
              className="mt-3 max-w-md leading-relaxed text-[#46443E]"
            >
              {footer.craftNote}
            </p>
          </div>

          <div className="md:col-span-3">
            <p
              style={{ fontFamily: "'Lemon', serif" }}
              className="text-xs font-medium text-[#1C1B18]"
            >
              Quick Links
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href="#top"
                  onClick={(event) => {
                    event.preventDefault();
                    onNavigateHome();
                  }}
                  style={{ fontFamily: "'Lemonada', sans-serif", fontSize: '12px' }}
                  className="transition-colors hover:text-[#1C1B18]"
                >
                  Back to Top
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenContact}
                  style={{ fontFamily: "'Lemonada', sans-serif", fontSize: '12px' }}
                  className="transition-colors hover:text-[#1C1B18]"
                >
                  Contact Page
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p
              style={{ fontFamily: "'Lemonada', sans-serif" }}
              className="text-xs font-medium text-[#1C1B18]"
            >
              Trade &amp; Tasting
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={onOpenContact}
                  style={{ fontFamily: "'Lemonada', sans-serif" }}
                  className="text-left font-medium text-[#243E2D] underline decoration-[#CFCAC0] underline-offset-4 transition-colors hover:decoration-[#243E2D]"
                >
                  Get in touch
                </button>
              </li>
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  style={{ fontFamily: "'Lemonada', sans-serif", fontSize: '12px' }}
                  className="transition-colors hover:text-[#1C1B18]"
                >
                  {contact.email}
                </a>
              </li>
              <li className="tabular-nums">
                <a
                  href={`tel:${contact.phone}`}
                  style={{ fontSize: '12px', fontFamily: "'Lemonada', sans-serif" }}
                  className="transition-colors hover:text-[#1C1B18]"
                >
                  {contact.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 pt-6 text-xs sm:flex-row sm:items-center">
          <p style={{ fontFamily: "'Lemonada', sans-serif" }}>{footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
