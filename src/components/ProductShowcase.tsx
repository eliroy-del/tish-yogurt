import { tishYogurtConfig } from '../data/tishYogurtData';
import { useReveal } from '../hooks/useReveal';
import { ProductCard } from './ProductCard';

interface ProductShowcaseProps {
  onInquireProduct: (productName: string) => void;
}

export function ProductShowcase({ onInquireProduct }: ProductShowcaseProps) {
  const { showcase, products } = tishYogurtConfig;
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="the-three"
      ref={ref}
      className={`reveal-section border-b border-[#231B16]/10 bg-[#FAF4EF] ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-4 border-b border-[#DFDBD2] pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#243E2D]">{showcase.kicker}</p>
            <h2
              className="mt-2 font-serif font-normal tracking-tight text-[#1C1B18]"
              style={{
                fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)',
                lineHeight: 1.12,
                textWrap: 'balance',
              }}
            >
              {showcase.headline}
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#5E5B53] sm:text-base">
            {showcase.subheadline}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onInquireProduct={onInquireProduct}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
