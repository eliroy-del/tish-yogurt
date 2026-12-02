import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { ProductTabKey, YogurtProduct } from '../data/tishYogurtData';
import { BottleImage } from './BottleImage';

interface ProductCardProps {
  product: YogurtProduct;
  onInquireProduct: (productName: string) => void;
}

const TAB_LABELS: Array<{ key: ProductTabKey; label: string }> = [
  { key: 'tasting', label: 'Tasting Notes' },
  { key: 'enjoy', label: 'How to Enjoy' },
  { key: 'ingredients', label: 'Key Ingredients' },
];

export function ProductCard({ product, onInquireProduct }: ProductCardProps) {
  const [activeTab, setActiveTab] = useState<ProductTabKey>('tasting');

  return (
    <article
      id={`product-${product.id}`}
      className="group flex flex-col rounded-xl border border-[#DFDBD2] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_-12px_rgba(28,27,24,0.12)]"
    >
      {/* Bottle Image Stage */}
      <div className="relative flex aspect-[4/4.2] w-full items-center justify-center overflow-hidden rounded-t-[11px] border-b border-[#EFECE5] bg-white p-6">
        <BottleImage
          src={product.imageSrc}
          alt={product.imageAlt}
          label={product.name}
          tintColor={product.accentTint}
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-6">
        {/* Quiet single-line unboxed metadata kicker */}
        <div className="flex items-center justify-between gap-3 text-xs font-medium text-[#5E5B53]">
          <span className="tabular-nums">{product.orderLabel}</span>
          <span className="tabular-nums">{product.volume}</span>
        </div>

        <h3 className="mt-2 font-serif text-2xl font-normal tracking-tight text-[#1C1B18]">
          {product.name}
        </h3>

        <p className="mt-0.5 text-sm font-medium text-[#243E2D]">{product.subtitle}</p>

        <p className="mt-3 text-sm leading-relaxed text-[#46443E]">
          {product.shortDescription}
        </p>

        {/* Unboxed typographic ingredient attributes */}
        <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 border-y border-[#EFECE5] py-3 text-xs font-medium text-[#5E5B53]">
          {product.tags.map((tag, index) => (
            <span key={tag} className="inline-flex items-center gap-2 whitespace-nowrap">
              {index > 0 && <span aria-hidden="true">·</span>}
              <span>{tag}</span>
            </span>
          ))}
        </div>

        {/* Interactive Tasting / Enjoy / Ingredients Switcher */}
        <div className="mt-5">
          <div
            role="tablist"
            aria-label={`${product.name} details`}
            className="grid grid-cols-3 gap-1 rounded-lg bg-[#F3F0E9] p-1"
          >
            {TAB_LABELS.map((tab) => {
              const isSelected = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.key)}
                  className={`min-h-[38px] rounded-md px-2 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#243E2D] ${
                    isSelected
                      ? 'bg-white text-[#1C1B18] shadow-xs'
                      : 'text-[#5E5B53] hover:text-[#1C1B18]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            className="mt-4 min-h-[132px] rounded-lg border border-[#EFECE5] bg-[#FAF9F5] p-4"
          >
            {activeTab === 'tasting' && (
              <div>
                <p className="text-sm font-medium text-[#1C1B18]">
                  {product.tabs.tasting.headline}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5E5B53]">
                  {product.tabs.tasting.notes}
                </p>
                <p className="mt-2.5 text-xs font-medium text-[#243E2D]">
                  Finish: {product.tabs.tasting.finish}
                </p>
              </div>
            )}

            {activeTab === 'enjoy' && (
              <div>
                <p className="text-sm font-medium text-[#1C1B18]">
                  {product.tabs.enjoy.headline}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5E5B53]">
                  {product.tabs.enjoy.guidance}
                </p>
                <p className="mt-2.5 text-xs font-medium text-[#243E2D]">
                  {product.tabs.enjoy.serveTemp}
                </p>
              </div>
            )}

            {activeTab === 'ingredients' && (
              <div>
                <p className="text-sm font-medium text-[#1C1B18]">
                  {product.tabs.ingredients.headline}
                </p>
                <ul className="mt-2 space-y-1 text-xs text-[#46443E]">
                  {product.tabs.ingredients.list.map((ingredient) => (
                    <li key={ingredient} className="flex items-start gap-2">
                      <span aria-hidden="true" className="text-[#243E2D]">
                        —
                      </span>
                      <span>{ingredient}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-2.5 text-[11px] text-[#5E5B53]">
                  {product.tabs.ingredients.nutritionNote}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Serving Highlight & Card Action */}
        <div className="mt-auto pt-5">
          <p className="text-xs leading-relaxed text-[#5E5B53]">
            <span className="font-medium text-[#1C1B18]">Serving note: </span>
            {product.servingIdea}
          </p>

          <button
            type="button"
            onClick={() => onInquireProduct(product.name)}
            className="mt-4 inline-flex min-h-[40px] w-full items-center justify-between rounded-md border border-[#DFDBD2] bg-white px-4 py-2 text-sm font-medium text-[#1C1B18] transition-colors duration-150 hover:border-[#243E2D] hover:text-[#243E2D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#243E2D]"
          >
            <span className="truncate">Inquire about {product.name}</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
