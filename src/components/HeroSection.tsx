import { ArrowDownRight } from 'lucide-react';
import { tishYogurtConfig } from '../data/tishYogurtData';
import { BottleImage } from './BottleImage';

interface HeroSectionProps {
  onOpenInquiry: () => void;
}

export function HeroSection({ onOpenInquiry }: HeroSectionProps) {
  const { hero, products } = tishYogurtConfig;

  return (
    <section id="top" className="border-b border-[#DFDBD2] bg-[#F8F6F1]">
      <div className="mx-auto max-w-6xl px-4 pt-10 pb-12 sm:px-6 sm:pt-14 sm:pb-16 lg:px-8 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="flex flex-col justify-between lg:col-span-6 lg:py-4">
            <div>
              <p className="text-sm font-medium tracking-wide text-[#5E5B53]">
                {hero.kicker}
              </p>

              <h1
                className="mt-4 font-serif font-normal tracking-tight text-[#1C1B18]"
                style={{
                  fontSize: 'clamp(2.35rem, 4.2vw, 3.85rem)',
                  lineHeight: 1.07,
                  textWrap: 'balance',
                }}
              >
                {hero.headline}
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#46443E] sm:text-lg">
                {hero.subheadline}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#the-three"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#243E2D] px-6 py-3 text-sm font-medium text-[#F8F6F1] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1A2F22] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#243E2D]"
                >
                  <span>{hero.primaryCta}</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={onOpenInquiry}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#CFCAC0] bg-white px-6 py-3 text-sm font-medium text-[#1C1B18] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#243E2D] hover:text-[#243E2D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#243E2D]"
                >
                  {hero.secondaryCta}
                </button>
              </div>
            </div>

            <div className="mt-10 border-t border-[#DFDBD2] pt-5 text-xs text-[#5E5B53]">
              <span>{tishYogurtConfig.brand.tagline}</span>
              <span className="mx-2" aria-hidden="true">
                ·
              </span>
              <span>{tishYogurtConfig.brand.batchOrigin}</span>
            </div>
          </div>

          {/* Right Trio Bottle Stage */}
          <div className="lg:col-span-6">
            <div className="flex h-full flex-col justify-between rounded-xl border border-[#DFDBD2] bg-white p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-[#EFECE5] pb-4 text-xs font-medium text-[#5E5B53]">
                <span>Current Bottle Trio</span>
                <span className="tabular-nums">3 × 350 ml Chilled</span>
              </div>

              <div className="grid grid-cols-3 items-end gap-3 py-6 sm:gap-5 sm:py-8">
                {products.map((product, index) => (
                  <a
                    key={product.id}
                    href={`#product-${product.id}`}
                    className="group flex flex-col items-center text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#243E2D]"
                  >
                    <div
                      className={`relative flex w-full items-end justify-center transition-transform duration-200 group-hover:-translate-y-1 ${
                        index === 1 ? 'aspect-[3/4.3]' : 'aspect-[3/4.1]'
                      }`}
                    >
                      <BottleImage
                        src={product.imageSrc}
                        alt={product.imageAlt}
                        label={product.name}
                        tintColor={product.accentTint}
                        priority
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <span className="mt-3 font-serif text-sm font-medium text-[#1C1B18] group-hover:text-[#243E2D] sm:text-base">
                      {product.name}
                    </span>
                    <span className="mt-0.5 text-xs text-[#5E5B53]">{product.status}</span>
                  </a>
                ))}
              </div>

              <div className="flex items-center justify-between border-t border-[#EFECE5] pt-4 text-xs text-[#5E5B53]">
                <span>Shake well before pouring</span>
                <span>Keep refrigerated at 2–4°C</span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 3-Column Editorial Proof Strip */}
        <div className="mt-10 grid grid-cols-1 divide-y divide-[#DFDBD2] border-y border-[#DFDBD2] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {hero.proofStrip.map((item) => (
            <div key={item.title} className="py-5 sm:px-6 sm:first:pl-0 sm:last:pr-0">
              <p className="font-serif text-base font-medium text-[#1C1B18]">{item.title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5E5B53]">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
