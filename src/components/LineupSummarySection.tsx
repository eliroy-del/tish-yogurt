import { ArrowUpRight } from 'lucide-react';
import { tishYogurtConfig } from '../data/tishYogurtData';
import { useReveal } from '../hooks/useReveal';

interface LineupSummarySectionProps {
  onOpenInquiry: () => void;
}

export function LineupSummarySection({ onOpenInquiry }: LineupSummarySectionProps) {
  const { stockistSummary, products, contact } = tishYogurtConfig;
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="stockists"
      ref={ref}
      className={`reveal-section border-b border-[#DFDBD2] bg-[#EFECE5]/45 ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Stockist & Wholesale Narrative */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-sm font-medium text-[#243E2D]">{stockistSummary.kicker}</p>
              <h2
                className="mt-3 font-serif font-normal tracking-tight text-[#1C1B18]"
                style={{
                  fontSize: 'clamp(1.75rem, 3vw, 2.4rem)',
                  lineHeight: 1.15,
                  textWrap: 'balance',
                }}
              >
                {stockistSummary.headline}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#46443E]">
                {stockistSummary.description}
              </p>

              <ul className="mt-6 space-y-2.5 border-t border-[#DFDBD2] pt-6 text-sm text-[#3B3934]">
                {stockistSummary.regionalMarkets.map((market) => (
                  <li key={market} className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="text-[#243E2D]">
                      —
                    </span>
                    <span>{market}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border-t border-[#DFDBD2] pt-6">
              <p className="text-xs font-medium text-[#5E5B53]">
                {stockistSummary.availabilityNote}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onOpenInquiry}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#243E2D] px-6 py-3 text-sm font-medium text-[#F8F6F1] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1A2F22] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#243E2D]"
                >
                  <span>{stockistSummary.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href={`mailto:${contact.email}`}
                  className="text-sm font-medium text-[#1C1B18] underline decoration-[#CFCAC0] underline-offset-4 transition-colors hover:text-[#243E2D] hover:decoration-[#243E2D]"
                >
                  {contact.email}
                </a>
              </div>
            </div>
          </div>

          {/* Clean Lineup Specification Table */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-xl border border-[#DFDBD2] bg-white">
              <div className="border-b border-[#EFECE5] px-6 py-4">
                <h3 className="font-serif text-lg font-normal text-[#1C1B18]">
                  At-a-Glance Bottle Comparison
                </h3>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#EFECE5] bg-[#FAF9F5] text-xs font-medium text-[#5E5B53]">
                      <th className="px-6 py-3.5 font-medium">Profile</th>
                      <th className="px-6 py-3.5 font-medium">Texture</th>
                      <th className="px-6 py-3.5 font-medium">Best Paired With</th>
                      <th className="px-6 py-3.5 text-right font-medium">Bottle</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFECE5]">
                    {products.map((product) => (
                      <tr key={product.id} className="align-top">
                        <td className="px-6 py-4">
                          <div className="font-serif text-base font-medium text-[#1C1B18]">
                            {product.name}
                          </div>
                          <div className="mt-0.5 text-xs text-[#5E5B53]">
                            {product.status} · {product.batchWindow}
                          </div>
                        </td>
                        <td className="px-6 py-4 text-[#46443E]">{product.textureProfile}</td>
                        <td className="px-6 py-4 text-[#46443E]">{product.bestPairedWith}</td>
                        <td className="px-6 py-4 text-right font-medium tabular-nums text-[#1C1B18]">
                          {product.volume}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="flex flex-col justify-between gap-2 border-t border-[#EFECE5] bg-[#FAF9F5] px-6 py-4 text-xs text-[#5E5B53] sm:flex-row sm:items-center">
                <span>{contact.kitchenAddress}</span>
                <span className="tabular-nums">{contact.deliverySchedule}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
