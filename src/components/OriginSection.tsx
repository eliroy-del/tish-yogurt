import { tishYogurtConfig } from '../data/tishYogurtData';
import { useReveal } from '../hooks/useReveal';

export function OriginSection() {
  const { origin } = tishYogurtConfig;
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="our-craft"
      ref={ref}
      className={`reveal-section border-b border-[#DFDBD2] bg-[#EFECE5]/55 ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#243E2D]">{origin.kicker}</p>
            <h2
              className="mt-3 font-serif font-normal tracking-tight text-[#1C1B18]"
              style={{
                fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
                lineHeight: 1.15,
                textWrap: 'balance',
              }}
            >
              {origin.headline}
            </h2>
          </div>

          <div className="space-y-5 lg:col-span-7">
            {origin.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="max-w-2xl text-base leading-relaxed text-[#3B3934] sm:text-[17px]"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* 3-Step Craft Rhythm */}
        <div className="mt-14 grid grid-cols-1 gap-6 border-t border-[#DFDBD2] pt-10 md:grid-cols-3 md:gap-8">
          {origin.craftSteps.map((step) => (
            <div key={step.step} className="flex flex-col">
              <span className="font-serif text-sm font-medium tabular-nums text-[#243E2D]">
                {step.step}.
              </span>
              <h3 className="mt-2 font-serif text-xl font-normal text-[#1C1B18]">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5E5B53]">{step.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
