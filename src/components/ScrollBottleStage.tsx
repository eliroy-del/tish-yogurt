import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { tishYogurtConfig, type IngredientTheme } from '../data/tishYogurtData';
import { FloatingIngredients } from './FloatingIngredients';

interface ScrollBottleStageProps {
  onOpenInquiry: (productName?: string) => void;
  onOpenOrder: () => void;
}

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function parseHexRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

function interpolateHexStops(
  hexA: string,
  hexB: string,
  hexC: string,
  hexD: string,
  tAB: number,
  tBC: number,
  tCD: number
): string {
  const [rA, gA, bA] = parseHexRgb(hexA);
  const [rB, gB, bB] = parseHexRgb(hexB);
  const [rC, gC, bC] = parseHexRgb(hexC);
  const [rD, gD, bD] = parseHexRgb(hexD);

  const r1 = rA + (rB - rA) * tAB;
  const g1 = gA + (gB - gA) * tAB;
  const b1 = bA + (bB - bA) * tAB;

  const r2 = r1 + (rC - r1) * tBC;
  const g2 = g1 + (gC - g1) * tBC;
  const b2 = b1 + (bC - b1) * tBC;

  const r = Math.round(r2 + (rD - r2) * tCD);
  const g = Math.round(g2 + (gD - g2) * tCD);
  const b = Math.round(b2 + (bD - b2) * tCD);

  return `rgb(${r}, ${g}, ${b})`;
}

const LIQUID_COLORS: Record<
  IngredientTheme,
  {
    leftHighlight: string;
    main: string;
    edge: string;
    deep: string;
    sheen: string;
    speck: string;
  }
> = {
  strawberry: {
    leftHighlight: '#F5D6DA',
    main: '#E6B3B9',
    edge: '#CD9098',
    deep: '#BD7E87',
    sheen: '#FDF1F3',
    speck: '#B84B58',
  },
  vanilla: {
    leftHighlight: '#FAF5E6',
    main: '#EAE1C5',
    edge: '#D5C9A3',
    deep: '#C3B68D',
    sheen: '#FFFDF7',
    speck: '#856B45',
  },
  banana: {
    leftHighlight: '#FAF3C4',
    main: '#E9DD93',
    edge: '#D2C36C',
    deep: '#BFAE52',
    sheen: '#FFFCEB',
    speck: '#A88C34',
  },
};

const DIAGONAL_WORDS = [
  {
    text: 'FRESH',
    start: 0.285,
    end: 0.345,
    startX: 10,
    endX: 88,
    startY: 108,
    endY: -10,
  },
  {
    text: 'CREAMY',
    start: 0.35,
    end: 0.41,
    startX: 10,
    endX: 88,
    startY: 108,
    endY: -10,
  },
  {
    text: 'DELICIOUS',
    start: 0.415,
    end: 0.475,
    startX: 10,
    endX: 88,
    startY: 108,
    endY: -10,
  },
] as const;

export function ScrollBottleStage({
  onOpenInquiry,
  onOpenOrder,
}: ScrollBottleStageProps) {
  const { hero, products } = tishYogurtConfig;

  const [scrollProgress, setScrollProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPreference = () => setReducedMotion(mediaQuery.matches);
    syncPreference();
    mediaQuery.addEventListener('change', syncPreference);
    return () => mediaQuery.removeEventListener('change', syncPreference);
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setScrollProgress(0);
      return;
    }

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const el = stageRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const scrollSpan = el.offsetHeight - window.innerHeight;
      if (scrollSpan <= 0) {
        setScrollProgress(0);
        return;
      }

      const current = clamp01(-rect.top / scrollSpan);
      setScrollProgress((prev) => (Math.abs(prev - current) > 0.001 ? current : prev));
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [reducedMotion]);

  const strawberryProduct =
    products.find((item) => item.id === 'strawberry') ?? products[1] ?? products[0];
  const vanillaProduct =
    products.find((item) => item.id === 'vanilla') ?? products[0];
  const bananaProduct =
    products.find((item) => item.id === 'banana') ?? products[2] ?? products[0];

  const strawberryLiquid = LIQUID_COLORS.strawberry;
  const vanillaLiquid = LIQUID_COLORS.vanilla;
  const bananaLiquid = LIQUID_COLORS.banana;

  const jumpToProgress = (targetProgress: number) => {
    if (reducedMotion) {
      document.querySelector('footer')?.scrollIntoView({ behavior: 'auto' });
      return;
    }
    const el = stageRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const scrollSpan = Math.max(0, el.offsetHeight - window.innerHeight);
    window.scrollTo({
      top: top + scrollSpan * targetProgress,
      behavior: 'smooth',
    });
  };

  // --- Left Narrative Choreography ---
  // 1. Initial Hero ("Tish Yogurt") disappears immediately on scroll (0.01 -> 0.05)
  const beat1Out = smoothstep(0.01, 0.05, scrollProgress);
  const beat1Opacity = reducedMotion ? 1 : 1 - beat1Out;
  const beat1Y = -56 * beat1Out;

  // 2. Strawberry Flavoured text during pour (0.12 -> 0.165), fades out before bottle centers (0.205 -> 0.24)
  const beatSpotlightIn = smoothstep(0.12, 0.165, scrollProgress);
  const beatSpotlightOut = smoothstep(0.205, 0.24, scrollProgress);
  const beatSpotlightOpacity = reducedMotion ? 0 : beatSpotlightIn * (1 - beatSpotlightOut);
  const beatSpotlightY = 64 * (1 - beatSpotlightIn) - 36 * beatSpotlightOut;

  // 3. Vanilla Flavoured text enters on left (0.51 -> 0.575), fades out before Banana descends (0.61 -> 0.675)
  const beatVanillaIn = smoothstep(0.51, 0.575, scrollProgress);
  const beatVanillaOut = smoothstep(0.61, 0.675, scrollProgress);
  const beatVanillaOpacity = reducedMotion ? 0 : beatVanillaIn * (1 - beatVanillaOut);
  const beatVanillaY = 52 * (1 - beatVanillaIn) - 36 * beatVanillaOut;

  // 4. Banana Flavoured text enters on left as Banana appears from top (0.68 -> 0.75), fades before Trio (0.78 -> 0.84)
  const beatBananaIn = smoothstep(0.68, 0.75, scrollProgress);
  const beatBananaOut = smoothstep(0.78, 0.84, scrollProgress);
  const beatBananaOpacity = reducedMotion ? 0 : beatBananaIn * (1 - beatBananaOut);
  const beatBananaY = 52 * (1 - beatBananaIn) - 36 * beatBananaOut;

  // 5. Finale Trio Headline & CTAs ("One creamery. Three bottles.") (0.85 -> 0.94)
  const beatTrioIn = reducedMotion ? 0 : smoothstep(0.85, 0.94, scrollProgress);
  const beatTrioOpacity = beatTrioIn;
  const beatTrioY = 38 * (1 - beatTrioIn);

  // --- Finale Trio Alignment Progress (0.79 -> 0.925) ---
  const trioProgress = reducedMotion ? 0 : smoothstep(0.79, 0.925, scrollProgress);

  // --- Strawberry Bottle Choreography ---
  // Cap opens (0.055 -> 0.095), seals back down (0.195 -> 0.23)
  const lidOpen = smoothstep(0.055, 0.095, scrollProgress);
  const lidClose = smoothstep(0.195, 0.23, scrollProgress);
  const capLift = reducedMotion ? 0 : lidOpen * (1 - lidClose);

  const capTranslateX = -34 * capLift;
  const capTranslateY = -66 * capLift;
  const capRotate = -26 * capLift;

  // Creamy strawberry yogurt pour stream (0.085 -> 0.205)
  const pourStart = smoothstep(0.085, 0.12, scrollProgress);
  const pourDrain = smoothstep(0.18, 0.205, scrollProgress);
  const pourActive = reducedMotion ? 0 : pourStart * (1 - pourDrain);

  const streamTopY = -180 + 264 * pourDrain;
  const streamBottomReach = smoothstep(0.085, 0.13, scrollProgress);

  // Rising liquid yogurt fill (0% empty until 0.10 -> 100% full at 0.195)
  const fillProgress = reducedMotion ? 0 : smoothstep(0.1, 0.195, scrollProgress);
  const surfaceY = 363 - (363 - 97) * fillProgress;
  const streamEndY = surfaceY * streamBottomReach + 84 * (1 - streamBottomReach);

  // Gentle liquid wave while pouring
  const waveSettle = 1 - smoothstep(0.19, 0.228, scrollProgress);
  const wavePhase = scrollProgress * 76;
  const waveAmp = (1.5 + 4.5 * Math.sin(fillProgress * Math.PI)) * waveSettle;
  const frontWaveOffset = Math.sin(wavePhase) * waveAmp;
  const backWaveOffset = Math.cos(wavePhase * 0.9 + 0.8) * (waveAmp * 0.9);
  const streamSway = Math.sin(wavePhase * 0.75) * 3.2 * pourActive;

  // Strawberry Solo Phase: right -> middle (0.23 -> 0.285), then right & disappear (0.465 -> 0.545)
  const bottleToCenter = reducedMotion ? 0 : smoothstep(0.23, 0.285, scrollProgress);
  const bottleExitRight = reducedMotion ? 0 : smoothstep(0.465, 0.545, scrollProgress);
  const soloCenterFactor = bottleToCenter * (1 - bottleExitRight);
  const strawberrySoloOpacity = reducedMotion ? 1 : 1 - smoothstep(0.49, 0.545, scrollProgress);

  // Strawberry Finale Rejoin Phase (0.80 -> 0.925): glides in from the left to flank Banana
  const strawberryTrioJoin = reducedMotion ? 0 : smoothstep(0.8, 0.925, scrollProgress);
  const strawberryTrioOpacity = reducedMotion ? 0 : smoothstep(0.8, 0.86, scrollProgress);
  const strawberryVisible = scrollProgress < 0.55 || scrollProgress > 0.795;
  const strawberryActiveOpacity =
    scrollProgress < 0.65 ? strawberrySoloOpacity : strawberryTrioOpacity;

  // --- Vanilla Bottle Intro (0.50 -> 0.57), Exit (0.61 -> 0.68), and Finale Rejoin (0.80 -> 0.925) ---
  const vanillaEnter = reducedMotion ? 0 : smoothstep(0.5, 0.57, scrollProgress);
  const vanillaExit = reducedMotion ? 0 : smoothstep(0.61, 0.68, scrollProgress);
  const vanillaSoloOpacity = vanillaEnter * (1 - vanillaExit);
  const vanillaSoloOffsetX = 64 * (1 - vanillaEnter);
  const vanillaSoloOffsetY = 24 * (1 - vanillaEnter) - 22 * vanillaExit;
  const vanillaSoloScale = (0.95 + 0.05 * vanillaEnter) * (1 - 0.08 * vanillaExit);

  const vanillaTrioJoin = reducedMotion ? 0 : smoothstep(0.8, 0.925, scrollProgress);
  const vanillaTrioOpacity = reducedMotion ? 0 : smoothstep(0.8, 0.86, scrollProgress);
  const vanillaVisible =
    !reducedMotion &&
    ((scrollProgress > 0.495 && scrollProgress < 0.69) || scrollProgress > 0.795);
  const vanillaActiveOpacity =
    scrollProgress < 0.74 ? vanillaSoloOpacity : vanillaTrioOpacity;

  // --- Banana Bottle: Drops From Top onto Right (0.64 -> 0.745), Then Moves Down to Middle (0.79 -> 0.925) ---
  const bananaEnter = reducedMotion ? 0 : smoothstep(0.64, 0.745, scrollProgress);
  const bananaOpacity = reducedMotion ? 0 : smoothstep(0.64, 0.69, scrollProgress);
  const bananaOffsetY = -560 * (1 - bananaEnter) - 42 * bananaEnter + 18 * trioProgress;
  const bananaScale = (0.94 + 0.06 * bananaEnter) * (1 - 0.22 * trioProgress);

  // --- Ingredient Rain Normalized Progress ---
  const strawberryRainProgress = reducedMotion
    ? 0
    : clamp01((scrollProgress - 0.002) / 0.49);
  const bananaRainProgress = reducedMotion
    ? 0
    : clamp01((scrollProgress - 0.625) / 0.375);

  // --- Solid Canvas Background Color Per Stage ---
  const vanillaCanvasBlend = reducedMotion ? 0 : smoothstep(0.47, 0.55, scrollProgress);
  const bananaCanvasBlend = reducedMotion ? 0 : smoothstep(0.63, 0.72, scrollProgress);
  const trioCanvasBlend = reducedMotion ? 0 : smoothstep(0.8, 0.92, scrollProgress);

  const activeCanvasColor = interpolateHexStops(
    strawberryProduct.canvasColor,
    vanillaProduct.canvasColor,
    bananaProduct.canvasColor,
    '#F3D9BC',
    vanillaCanvasBlend,
    bananaCanvasBlend,
    trioCanvasBlend
  );

  const bgTextParallaxY = reducedMotion ? 0 : scrollProgress * 42;

  const capRibs = Array.from({ length: 19 }, (_, i) => 117.5 + i * 3.6);

  // Computed transforms for each bottle wrapper inside the right col-span-6 slot
  const strawberryTransform = (() => {
    if (reducedMotion) return 'none';
    if (scrollProgress < 0.65) {
      return `translate3d(calc(${soloCenterFactor.toFixed(
        4
      )} * (-50% - var(--half-col-gap)) + ${bottleExitRight.toFixed(
        4
      )} * (110% + 12vw)), 0, 0)`;
    }
    const scale = 0.88 - 0.1 * strawberryTrioJoin;
    return `translate3d(calc(-50% - var(--half-col-gap) - ${(1 - strawberryTrioJoin).toFixed(
      4
    )} * 36vw - ${strawberryTrioJoin.toFixed(4)} * var(--trio-spread)), calc(${strawberryTrioJoin.toFixed(
      4
    )} * -24px), 0) scale(${scale.toFixed(3)})`;
  })();

  const vanillaTransform = (() => {
    if (scrollProgress < 0.74) {
      return `translate3d(${vanillaSoloOffsetX.toFixed(1)}px, ${vanillaSoloOffsetY.toFixed(
        1
      )}px, 0) scale(${vanillaSoloScale.toFixed(3)})`;
    }
    const scale = 0.88 - 0.1 * vanillaTrioJoin;
    return `translate3d(calc(-50% - var(--half-col-gap) + ${(1 - vanillaTrioJoin).toFixed(
      4
    )} * 36vw + ${vanillaTrioJoin.toFixed(4)} * var(--trio-spread)), calc(${vanillaTrioJoin.toFixed(
      4
    )} * -24px), 0) scale(${scale.toFixed(3)})`;
  })();

  const bananaTransform = `translate3d(calc(${trioProgress.toFixed(
    4
  )} * (-50% - var(--half-col-gap))), ${bananaOffsetY.toFixed(1)}px, 0) scale(${bananaScale.toFixed(
    3
  )})`;

  return (
    <section
      id="top"
      aria-label="Tish Yogurt Bottle Story"
      style={{ backgroundColor: activeCanvasColor }}
      className="relative border-b border-[#231B16]/10"
    >
      <div
        ref={stageRef}
        className={reducedMotion ? '' : 'h-[1120vh]'}
      >
        <div
          className={`${
            reducedMotion
              ? 'py-12 md:py-16'
              : 'sticky top-16 h-[calc(100vh-4rem)] min-h-[580px]'
          } relative w-full overflow-hidden`}
        >
          {/* Solid canvas background (no white-wash overlays) */}

          {/* Photorealistic Strawberries Falling Across the Entire Screen Width */}
          <FloatingIngredients
            theme="strawberry"
            progress={strawberryRainProgress}
            globalProgress={scrollProgress}
            reducedMotion={reducedMotion}
          />

          {/* Photorealistic Banana Cutouts Falling Across the Entire Screen Width */}
          <FloatingIngredients
            theme="banana"
            progress={bananaRainProgress}
            globalProgress={scrollProgress}
            reducedMotion={reducedMotion}
          />

          {/* Diagonal Bottom-to-Top Kinetic Copy Behind the Strawberry Bottle (One word at a time) */}
          {!reducedMotion && (
            <div
              style={{
                transform: `translate3d(0, ${bgTextParallaxY.toFixed(1)}px, 0)`,
                willChange: 'transform',
              }}
              className="pointer-events-none absolute inset-0 z-[3] overflow-hidden"
              aria-hidden="true"
            >
              {DIAGONAL_WORDS.map((word) => {
                if (scrollProgress <= word.start || scrollProgress >= word.end) {
                  return null;
                }

                const t = clamp01(
                  (scrollProgress - word.start) / (word.end - word.start)
                );
                const opacity =
                  smoothstep(0.0, 0.16, t) * (1 - smoothstep(0.82, 1.0, t));

                if (opacity <= 0.01) {
                  return null;
                }

                const xPct = word.startX + (word.endX - word.startX) * t;
                const yPct = word.startY + (word.endY - word.startY) * t;

                return (
                  <span
                    key={word.text}
                    style={{
                      left: `${xPct.toFixed(2)}%`,
                      top: `${yPct.toFixed(2)}%`,
                      opacity,
                      fontFamily: "'Lemon', serif",
                      fontWeight: 'bold',
                      fontSize: 'clamp(2.5rem, 7vw, 6.25rem)',
                      willChange: 'transform, opacity, top, left',
                    }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 -rotate-10 tracking-[0.16em] text-[#231B16] select-none"
                  >
                    {word.text}
                  </span>
                );
              })}
            </div>
          )}

          <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col justify-between px-4 py-6 sm:px-6 md:px-8 md:py-8">
            {/* Main 12-Column Split */}
            <div className="relative grid flex-1 grid-cols-12 items-center gap-4 [--half-col-gap:0.5rem] [--trio-spread:clamp(70px,12.5vw,120px)] md:gap-10 md:[--half-col-gap:1.25rem]">
              {/* Left Editorial Column */}
              <div className="relative z-20 col-span-6 flex h-full items-center">
                {/* Beat 1: Initial Homepage Hero ("Tish Yogurt") */}
                <div
                  aria-hidden={beat1Opacity < 0.08}
                  style={{
                    opacity: beat1Opacity,
                    transform: reducedMotion
                      ? 'none'
                      : `translate3d(0, ${beat1Y.toFixed(1)}px, 0)`,
                  }}
                  className={`${
                    beat1Opacity < 0.08 && !reducedMotion
                      ? 'pointer-events-none'
                      : 'pointer-events-auto'
                  } absolute inset-y-0 left-0 right-0 flex flex-col justify-center`}
                >
                  <h1
                    className="font-serif font-normal tracking-tight text-[#231B16]"
                    style={{
                      fontSize: 'clamp(2.25rem, 5.8vw, 5.5rem)',
                      lineHeight: 0.96,
                      textWrap: 'balance',
                    }}
                  >
                    <span
                      className="block"
                      style={{
                        fontFamily: "'Lemon', serif",
                        fontWeight: 'bold',
                        fontSize: '100.36px',
                      }}
                    >
                      {hero.headlineLine1}
                    </span>
                    <span
                      className="block"
                      style={{
                        fontStyle: 'normal',
                        fontWeight: 'normal',
                        fontFamily: "'Lemonada', sans-serif",
                        fontSize: '49.36px',
                        lineHeight: '47.2256px',
                      }}
                    >
                      {hero.headlineLine2}
                    </span>
                  </h1>

                  <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-6">
                    <button
                      type="button"
                      onClick={() => onOpenOrder()}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#2B1F19] px-5 py-2.5 text-xs font-medium text-[#FAF6F0] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#19120E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B1F19] sm:px-7 sm:py-3 sm:text-sm"
                    >
                      <span>{hero.primaryCta}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onOpenInquiry()}
                      className="min-h-[44px] border-b border-[#231B16]/45 py-1 text-xs font-medium text-[#231B16] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#231B16] hover:text-[#243E2D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#243E2D] sm:text-sm"
                    >
                      {hero.secondaryCta}
                    </button>
                  </div>
                </div>

                {/* Beat 2: Strawberry Flavoured Spotlight (During pour) */}
                {!reducedMotion && beatSpotlightOpacity > 0.01 && (
                  <div
                    aria-hidden={beatSpotlightOpacity < 0.08}
                    style={{
                      opacity: beatSpotlightOpacity,
                      transform: `translate3d(0, ${beatSpotlightY.toFixed(1)}px, 0)`,
                    }}
                    className={`${
                      beatSpotlightOpacity < 0.08 ? 'pointer-events-none' : 'pointer-events-auto'
                    } absolute inset-x-0 bottom-8 flex flex-col justify-end md:bottom-12`}
                  >
                    <h2
                      className="tracking-tight text-[#231B16]"
                      style={{
                        fontFamily: "'Lemon', serif",
                        fontWeight: 'normal',
                        fontSize: '40.16px',
                        lineHeight: 1.02,
                        textWrap: 'balance',
                      }}
                    >
                      {strawberryProduct.name}
                    </h2>

                    <p
                      className="mt-3 hidden max-w-md leading-relaxed text-[#4C4039] sm:block"
                      style={{
                        fontFamily: "'Lemonada', sans-serif",
                        fontSize: '13px',
                      }}
                    >
                      {strawberryProduct.tabs.tasting.headline}{' '}
                      {strawberryProduct.shortDescription}
                    </p>
                  </div>
                )}

                {/* Beat 3: Vanilla Flavoured Intro on Left */}
                {!reducedMotion && beatVanillaOpacity > 0.01 && (
                  <div
                    aria-hidden={beatVanillaOpacity < 0.08}
                    style={{
                      opacity: beatVanillaOpacity,
                      transform: `translate3d(0, ${beatVanillaY.toFixed(1)}px, 0)`,
                    }}
                    className={`${
                      beatVanillaOpacity < 0.08 ? 'pointer-events-none' : 'pointer-events-auto'
                    } absolute inset-y-0 left-0 right-0 flex flex-col justify-center`}
                  >
                    <h2
                      className="font-normal tracking-tight text-[#231B16]"
                      style={{
                        fontFamily: "'Lemon', serif",
                        fontSize: '43.16px',
                        lineHeight: 1.0,
                        textWrap: 'balance',
                      }}
                    >
                      {vanillaProduct.name}
                    </h2>

                    <p
                      className="mt-4 max-w-md leading-relaxed text-[#4C4039] sm:mt-5"
                      style={{
                        fontFamily: "'Lemonada', sans-serif",
                        fontSize: '13px',
                      }}
                    >
                      {vanillaProduct.tabs.tasting.headline}{' '}
                      {vanillaProduct.shortDescription}
                    </p>
                  </div>
                )}

                {/* Beat 4: Banana Flavoured Intro on Left */}
                {!reducedMotion && beatBananaOpacity > 0.01 && (
                  <div
                    aria-hidden={beatBananaOpacity < 0.08}
                    style={{
                      opacity: beatBananaOpacity,
                      transform: `translate3d(0, ${beatBananaY.toFixed(1)}px, 0)`,
                    }}
                    className={`${
                      beatBananaOpacity < 0.08 ? 'pointer-events-none' : 'pointer-events-auto'
                    } absolute inset-y-0 left-0 right-0 flex flex-col justify-center`}
                  >
                    <h2
                      className="tracking-tight text-[#231B16]"
                      style={{
                        fontFamily: "'Lemon', serif",
                        fontWeight: 'normal',
                        fontSize: '40.16px',
                        lineHeight: 1.0,
                        textWrap: 'balance',
                      }}
                    >
                      {bananaProduct.name}
                    </h2>

                    <p
                      className="mt-4 max-w-md leading-relaxed text-[#4C4039] sm:mt-5"
                      style={{
                        fontFamily: "'Lemonada', sans-serif",
                        fontSize: '13px',
                      }}
                    >
                      {bananaProduct.tabs.tasting.headline}{' '}
                      {bananaProduct.shortDescription}
                    </p>
                  </div>
                )}
              </div>

              {/* Right Column Anchor: Bottles transition smoothly into the centered Trio */}
              <div className="relative col-span-6 flex h-full items-center justify-center">
                {/* Strawberry Bottle (Solo Right -> Center -> Exit Right, then Left Flank of Finale Trio) */}
                {strawberryVisible && strawberryActiveOpacity > 0.01 && (
                  <div
                    style={{
                      opacity: strawberryActiveOpacity,
                      transform: strawberryTransform,
                      willChange: 'transform, opacity',
                    }}
                    className="flex w-full items-center justify-center"
                  >
                    <div className="relative z-10 aspect-[3/4] h-[310px] sm:h-[390px] lg:h-[440px] xl:h-[480px]">
                      <svg
                        viewBox="0 0 300 400"
                        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
                        aria-label={
                          fillProgress < 0.05
                            ? `Empty ${strawberryProduct.name} bottle`
                            : `${strawberryProduct.name} bottle`
                        }
                        role="img"
                      >
                        <defs>
                          <linearGradient id="sb-empty-glass-sheen" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="rgba(255,255,255,0.58)" />
                            <stop offset="16%" stopColor="rgba(255,255,255,0.12)" />
                            <stop offset="50%" stopColor="rgba(255,255,255,0.02)" />
                            <stop offset="84%" stopColor="rgba(255,255,255,0.12)" />
                            <stop offset="100%" stopColor="rgba(255,255,255,0.54)" />
                          </linearGradient>

                          <linearGradient id="sb-label-paper-wrap" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#ECE3E1" />
                            <stop offset="18%" stopColor="#FDFBF9" />
                            <stop offset="80%" stopColor="#FDFBF9" />
                            <stop offset="100%" stopColor="#E6DBDA" />
                          </linearGradient>

                          <linearGradient id="sb-glass-heel-base" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="rgba(255,255,255,0.28)" />
                            <stop offset="100%" stopColor="rgba(35,27,22,0.08)" />
                          </linearGradient>

                          <linearGradient id="sb-yogurt-liquid-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor={strawberryLiquid.edge} />
                            <stop offset="22%" stopColor={strawberryLiquid.leftHighlight} />
                            <stop offset="55%" stopColor={strawberryLiquid.main} />
                            <stop offset="88%" stopColor={strawberryLiquid.edge} />
                            <stop offset="100%" stopColor={strawberryLiquid.deep} />
                          </linearGradient>

                          <linearGradient id="sb-yogurt-pour-stream" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor={strawberryLiquid.edge} />
                            <stop offset="38%" stopColor={strawberryLiquid.sheen} />
                            <stop offset="72%" stopColor={strawberryLiquid.main} />
                            <stop offset="100%" stopColor={strawberryLiquid.deep} />
                          </linearGradient>

                          <clipPath id="sb-bottle-interior-clip">
                            <path d="M124 84 H176 V95 C176 105 194 114 194 131 V350 C194 359 187 363 175 363 H125 C113 363 106 359 106 350 V131 C106 114 124 105 124 95 Z" />
                          </clipPath>
                        </defs>

                        <ellipse cx="154" cy="368" rx="58" ry="7.5" fill="rgba(35,27,22,0.11)" />

                        <path
                          d="M122 79 H178 V94 C178 103 196 112 196 130 V351 C196 361 188 366 176 366 H124 C112 366 104 361 104 351 V130 C104 112 122 103 122 94 Z"
                          fill="url(#sb-empty-glass-sheen)"
                          stroke="rgba(35,27,22,0.20)"
                          strokeWidth="1.4"
                        />

                        {pourActive > 0.01 && (
                          <g opacity={pourActive}>
                            <path
                              d={`M ${(144 + streamSway * 0.4).toFixed(1)} ${streamTopY.toFixed(1)}
                                  C ${(142 + streamSway).toFixed(1)} 10, ${(145 - streamSway * 0.6).toFixed(1)} 55, 146 84
                                  L 146.5 ${streamEndY.toFixed(1)}
                                  L 154.5 ${streamEndY.toFixed(1)}
                                  L 154 84
                                  C ${(155 - streamSway * 0.6).toFixed(1)} 55, ${(157 + streamSway).toFixed(1)} 10, ${(155 + streamSway * 0.4).toFixed(1)} ${streamTopY.toFixed(1)} Z`}
                              fill="url(#sb-yogurt-pour-stream)"
                            />
                            <path
                              d={`M ${(149 + streamSway * 0.3).toFixed(1)} ${(streamTopY + 12).toFixed(1)}
                                  Q ${(148 + streamSway * 0.6).toFixed(1)} 40, 149.5 ${(streamEndY - 3).toFixed(1)}`}
                              stroke={strawberryLiquid.sheen}
                              strokeOpacity="0.82"
                              strokeWidth="2.1"
                              strokeLinecap="round"
                              fill="none"
                            />
                          </g>
                        )}

                        {fillProgress > 0.002 && (
                          <g clipPath="url(#sb-bottle-interior-clip)">
                            <path
                              d={`M 102 ${(surfaceY - 2).toFixed(1)}
                                  C 126 ${(surfaceY - 2 - backWaveOffset).toFixed(1)},
                                    174 ${(surfaceY - 2 + backWaveOffset).toFixed(1)},
                                    198 ${(surfaceY - 2).toFixed(1)}
                                  L 198 370 L 102 370 Z`}
                              fill={strawberryLiquid.deep}
                              opacity="0.72"
                            />
                            <path
                              d={`M 102 ${surfaceY.toFixed(1)}
                                  C 126 ${(surfaceY + frontWaveOffset).toFixed(1)},
                                    174 ${(surfaceY - frontWaveOffset).toFixed(1)},
                                    198 ${surfaceY.toFixed(1)}
                                  L 198 370 L 102 370 Z`}
                              fill="url(#sb-yogurt-liquid-grad)"
                            />
                            <g fill={strawberryLiquid.speck} opacity="0.28">
                              <circle cx="128" cy="296" r="1.4" />
                              <circle cx="166" cy="312" r="1.2" />
                              <circle cx="144" cy="336" r="1.5" />
                              <circle cx="176" cy="284" r="1.1" />
                              <circle cx="121" cy="328" r="1.1" />
                              <circle cx="154" cy="132" r="1.3" />
                              <circle cx="132" cy="122" r="1.1" />
                            </g>
                            <path
                              d={`M 104 ${surfaceY.toFixed(1)}
                                  C 126 ${(surfaceY + frontWaveOffset).toFixed(1)},
                                    174 ${(surfaceY - frontWaveOffset).toFixed(1)},
                                    196 ${surfaceY.toFixed(1)}`}
                              stroke={strawberryLiquid.sheen}
                              strokeWidth="2.4"
                              strokeLinecap="round"
                              fill="none"
                              opacity="0.9"
                            />
                            {pourActive > 0.05 && fillProgress < 0.96 && (
                              <g opacity={pourActive}>
                                <ellipse
                                  cx="150"
                                  cy={surfaceY + 0.5}
                                  rx={10 + 5 * Math.sin(wavePhase * 1.4)}
                                  ry="3.2"
                                  fill={strawberryLiquid.sheen}
                                  opacity="0.75"
                                />
                                <circle
                                  cx={142 - 4 * Math.sin(wavePhase)}
                                  cy={surfaceY - 5 - 3 * Math.abs(Math.cos(wavePhase))}
                                  r="2"
                                  fill={strawberryLiquid.main}
                                />
                                <circle
                                  cx={159 + 4 * Math.cos(wavePhase)}
                                  cy={surfaceY - 4 - 4 * Math.abs(Math.sin(wavePhase))}
                                  r="1.7"
                                  fill={strawberryLiquid.sheen}
                                />
                              </g>
                            )}
                          </g>
                        )}

                        <path
                          d="M126 83 H174 V95 C174 105 191 114 191 131 V346 C191 353 185 357 175 357 H125 C115 357 109 353 109 346 V131 C109 114 126 105 126 95 Z"
                          fill="none"
                          stroke="rgba(255,255,255,0.56)"
                          strokeWidth="1.05"
                        />
                        <path
                          d="M106 347 Q150 356 194 347 L194 354 Q150 364 106 354 Z"
                          fill="url(#sb-glass-heel-base)"
                          stroke="rgba(35,27,22,0.11)"
                          strokeWidth="0.7"
                        />
                        <rect x="113" y="128" width="6.5" height="216" rx="3.25" fill="rgba(255,255,255,0.52)" />
                        <rect x="183.5" y="134" width="3" height="204" rx="1.5" fill="rgba(255,255,255,0.36)" />
                        <rect
                          x="120"
                          y="80"
                          width="60"
                          height="5"
                          rx="2.5"
                          fill="rgba(255,255,255,0.78)"
                          stroke="rgba(35,27,22,0.18)"
                          strokeWidth="0.9"
                        />
                        <rect x="104.2" y="150.8" width="91.6" height="111.2" rx="2.5" fill="url(#sb-label-paper-wrap)" />
                      </svg>

                      <img
                        src={strawberryProduct.imageSrc}
                        alt={`${strawberryProduct.name} bottle label`}
                        referrerPolicy="no-referrer"
                        loading="eager"
                        decoding="async"
                        style={{
                          clipPath: 'inset(37.75% 34.7% 34.55% 34.7% round 2px)',
                          mixBlendMode: 'multiply',
                        }}
                        className="pointer-events-none absolute inset-0 z-20 h-full w-full object-contain select-none"
                      />

                      <svg
                        viewBox="0 0 300 400"
                        aria-hidden="true"
                        style={{
                          transformOrigin: '150px 66px',
                          transform: `translate3d(${capTranslateX.toFixed(1)}px, ${capTranslateY.toFixed(
                            1
                          )}px, 0) rotate(${capRotate.toFixed(1)}deg)`,
                          willChange: 'transform',
                        }}
                        className="pointer-events-none absolute inset-0 z-30 h-full w-full overflow-visible"
                      >
                        <defs>
                          <linearGradient id="sb-black-cap-body" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#1A1819" />
                            <stop offset="22%" stopColor="#3C393B" />
                            <stop offset="48%" stopColor="#1B191A" />
                            <stop offset="82%" stopColor="#111010" />
                            <stop offset="100%" stopColor="#262425" />
                          </linearGradient>
                          <linearGradient id="sb-black-cap-top" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#2C2A2B" />
                            <stop offset="35%" stopColor="#4A4749" />
                            <stop offset="100%" stopColor="#181617" />
                          </linearGradient>
                        </defs>
                        <path
                          d="M115 57 C115 52, 121 50, 150 50 C179 50, 185 52, 185 57 V75 H115 Z"
                          fill="url(#sb-black-cap-body)"
                        />
                        <path
                          d="M117 54 C122 50.5, 178 50.5, 183 54"
                          fill="none"
                          stroke="url(#sb-black-cap-top)"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                        />
                        <g opacity="0.72">
                          {capRibs.map((rx) => (
                            <g key={rx}>
                              <line x1={rx} y1="56.5" x2={rx} y2="74" stroke="#090808" strokeWidth="1.35" />
                              <line
                                x1={rx + 1.2}
                                y1="56.5"
                                x2={rx + 1.2}
                                y2="74"
                                stroke="rgba(255,255,255,0.16)"
                                strokeWidth="0.7"
                              />
                            </g>
                          ))}
                        </g>
                        <rect
                          x="114.5"
                          y="74.5"
                          width="71"
                          height="5.5"
                          rx="1.5"
                          fill="#161415"
                          stroke="rgba(255,255,255,0.10)"
                          strokeWidth="0.6"
                        />
                      </svg>
                    </div>
                  </div>
                )}

                {/* Vanilla Bottle (Solo Right -> Exit, then Right Flank of Finale Trio) */}
                {vanillaVisible && vanillaActiveOpacity > 0.01 && (
                  <div
                    style={{
                      opacity: vanillaActiveOpacity,
                      transform: vanillaTransform,
                      willChange: 'transform, opacity',
                    }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <div className="relative z-10 aspect-[3/4] h-[310px] sm:h-[390px] lg:h-[440px] xl:h-[480px]">
                      <svg
                        viewBox="0 0 300 400"
                        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
                        aria-label={`${vanillaProduct.name} bottle`}
                        role="img"
                      >
                        <defs>
                          <linearGradient id="vn-empty-glass-sheen" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="rgba(255,255,255,0.58)" />
                            <stop offset="16%" stopColor="rgba(255,255,255,0.12)" />
                            <stop offset="50%" stopColor="rgba(255,255,255,0.02)" />
                            <stop offset="84%" stopColor="rgba(255,255,255,0.12)" />
                            <stop offset="100%" stopColor="rgba(255,255,255,0.54)" />
                          </linearGradient>

                          <linearGradient id="vn-label-paper-wrap" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#ECE6DB" />
                            <stop offset="18%" stopColor="#FDFBF7" />
                            <stop offset="80%" stopColor="#FDFBF7" />
                            <stop offset="100%" stopColor="#E4DDD0" />
                          </linearGradient>

                          <linearGradient id="vn-glass-heel-base" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="rgba(255,255,255,0.28)" />
                            <stop offset="100%" stopColor="rgba(35,27,22,0.08)" />
                          </linearGradient>

                          <linearGradient id="vn-yogurt-liquid-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor={vanillaLiquid.edge} />
                            <stop offset="22%" stopColor={vanillaLiquid.leftHighlight} />
                            <stop offset="55%" stopColor={vanillaLiquid.main} />
                            <stop offset="88%" stopColor={vanillaLiquid.edge} />
                            <stop offset="100%" stopColor={vanillaLiquid.deep} />
                          </linearGradient>

                          <clipPath id="vn-bottle-interior-clip">
                            <path d="M124 84 H176 V95 C176 105 194 114 194 131 V350 C194 359 187 363 175 363 H125 C113 363 106 359 106 350 V131 C106 114 124 105 124 95 Z" />
                          </clipPath>

                          <linearGradient id="vn-black-cap-body" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#1A1819" />
                            <stop offset="22%" stopColor="#3C393B" />
                            <stop offset="48%" stopColor="#1B191A" />
                            <stop offset="82%" stopColor="#111010" />
                            <stop offset="100%" stopColor="#262425" />
                          </linearGradient>

                          <linearGradient id="vn-black-cap-top" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#2C2A2B" />
                            <stop offset="35%" stopColor="#4A4749" />
                            <stop offset="100%" stopColor="#181617" />
                          </linearGradient>
                        </defs>

                        <ellipse cx="154" cy="368" rx="58" ry="7.5" fill="rgba(35,27,22,0.11)" />

                        <path
                          d="M122 79 H178 V94 C178 103 196 112 196 130 V351 C196 361 188 366 176 366 H124 C112 366 104 361 104 351 V130 C104 112 122 103 122 94 Z"
                          fill="url(#vn-empty-glass-sheen)"
                          stroke="rgba(35,27,22,0.20)"
                          strokeWidth="1.4"
                        />

                        <g clipPath="url(#vn-bottle-interior-clip)">
                          <rect x="102" y="97" width="96" height="273" fill="url(#vn-yogurt-liquid-grad)" />
                          <line
                            x1="104"
                            y1="97"
                            x2="196"
                            y2="97"
                            stroke={vanillaLiquid.sheen}
                            strokeWidth="2.2"
                            opacity="0.88"
                          />
                          <g fill={vanillaLiquid.speck} opacity="0.32">
                            <circle cx="129" cy="294" r="1.2" />
                            <circle cx="164" cy="316" r="1.0" />
                            <circle cx="145" cy="338" r="1.3" />
                            <circle cx="177" cy="288" r="0.9" />
                            <circle cx="120" cy="326" r="1.0" />
                            <circle cx="155" cy="128" r="1.1" />
                            <circle cx="133" cy="118" r="1.0" />
                            <circle cx="168" cy="136" r="1.1" />
                          </g>
                        </g>

                        <path
                          d="M126 83 H174 V95 C174 105 191 114 191 131 V346 C191 353 185 357 175 357 H125 C115 357 109 353 109 346 V131 C109 114 126 105 126 95 Z"
                          fill="none"
                          stroke="rgba(255,255,255,0.56)"
                          strokeWidth="1.05"
                        />
                        <path
                          d="M106 347 Q150 356 194 347 L194 354 Q150 364 106 354 Z"
                          fill="url(#vn-glass-heel-base)"
                          stroke="rgba(35,27,22,0.11)"
                          strokeWidth="0.7"
                        />
                        <rect x="113" y="128" width="6.5" height="216" rx="3.25" fill="rgba(255,255,255,0.52)" />
                        <rect x="183.5" y="134" width="3" height="204" rx="1.5" fill="rgba(255,255,255,0.36)" />
                        <rect
                          x="120"
                          y="80"
                          width="60"
                          height="5"
                          rx="2.5"
                          fill="rgba(255,255,255,0.78)"
                          stroke="rgba(35,27,22,0.18)"
                          strokeWidth="0.9"
                        />
                        <rect x="104.2" y="150.8" width="91.6" height="111.2" rx="2.5" fill="url(#vn-label-paper-wrap)" />

                        <path
                          d="M115 57 C115 52, 121 50, 150 50 C179 50, 185 52, 185 57 V75 H115 Z"
                          fill="url(#vn-black-cap-body)"
                        />
                        <path
                          d="M117 54 C122 50.5, 178 50.5, 183 54"
                          fill="none"
                          stroke="url(#vn-black-cap-top)"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                        />
                        <g opacity="0.72">
                          {capRibs.map((rx) => (
                            <g key={rx}>
                              <line x1={rx} y1="56.5" x2={rx} y2="74" stroke="#090808" strokeWidth="1.35" />
                              <line
                                x1={rx + 1.2}
                                y1="56.5"
                                x2={rx + 1.2}
                                y2="74"
                                stroke="rgba(255,255,255,0.16)"
                                strokeWidth="0.7"
                              />
                            </g>
                          ))}
                        </g>
                        <rect
                          x="114.5"
                          y="74.5"
                          width="71"
                          height="5.5"
                          rx="1.5"
                          fill="#161415"
                          stroke="rgba(255,255,255,0.10)"
                          strokeWidth="0.6"
                        />
                      </svg>

                      <img
                        src={vanillaProduct.imageSrc}
                        alt={`${vanillaProduct.name} bottle label`}
                        referrerPolicy="no-referrer"
                        loading="eager"
                        decoding="async"
                        style={{
                          clipPath: 'inset(37.75% 34.7% 34.55% 34.7% round 2px)',
                          mixBlendMode: 'multiply',
                        }}
                        className="pointer-events-none absolute inset-0 z-20 h-full w-full object-contain select-none"
                      />
                    </div>
                  </div>
                )}

                {/* Banana Bottle (Drops From Top -> Moves Down to Middle of Finale Trio) */}
                {!reducedMotion && bananaOpacity > 0.01 && (
                  <div
                    style={{
                      opacity: bananaOpacity,
                      transform: bananaTransform,
                      willChange: 'transform, opacity',
                    }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <div className="relative z-10 aspect-[3/4] h-[310px] sm:h-[390px] lg:h-[440px] xl:h-[480px]">
                      <svg
                        viewBox="0 0 300 400"
                        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
                        aria-label={`${bananaProduct.name} bottle`}
                        role="img"
                      >
                        <defs>
                          <linearGradient id="bn-empty-glass-sheen" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="rgba(255,255,255,0.58)" />
                            <stop offset="16%" stopColor="rgba(255,255,255,0.12)" />
                            <stop offset="50%" stopColor="rgba(255,255,255,0.02)" />
                            <stop offset="84%" stopColor="rgba(255,255,255,0.12)" />
                            <stop offset="100%" stopColor="rgba(255,255,255,0.54)" />
                          </linearGradient>

                          <linearGradient id="bn-label-paper-wrap" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#EFEAD8" />
                            <stop offset="18%" stopColor="#FDFCF8" />
                            <stop offset="80%" stopColor="#FDFCF8" />
                            <stop offset="100%" stopColor="#E6DFC8" />
                          </linearGradient>

                          <linearGradient id="bn-glass-heel-base" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="rgba(255,255,255,0.28)" />
                            <stop offset="100%" stopColor="rgba(35,27,22,0.08)" />
                          </linearGradient>

                          <linearGradient id="bn-yogurt-liquid-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor={bananaLiquid.edge} />
                            <stop offset="22%" stopColor={bananaLiquid.leftHighlight} />
                            <stop offset="55%" stopColor={bananaLiquid.main} />
                            <stop offset="88%" stopColor={bananaLiquid.edge} />
                            <stop offset="100%" stopColor={bananaLiquid.deep} />
                          </linearGradient>

                          <clipPath id="bn-bottle-interior-clip">
                            <path d="M124 84 H176 V95 C176 105 194 114 194 131 V350 C194 359 187 363 175 363 H125 C113 363 106 359 106 350 V131 C106 114 124 105 124 95 Z" />
                          </clipPath>

                          <linearGradient id="bn-black-cap-body" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#1A1819" />
                            <stop offset="22%" stopColor="#3C393B" />
                            <stop offset="48%" stopColor="#1B191A" />
                            <stop offset="82%" stopColor="#111010" />
                            <stop offset="100%" stopColor="#262425" />
                          </linearGradient>

                          <linearGradient id="bn-black-cap-top" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#2C2A2B" />
                            <stop offset="35%" stopColor="#4A4749" />
                            <stop offset="100%" stopColor="#181617" />
                          </linearGradient>
                        </defs>

                        <ellipse cx="154" cy="368" rx="58" ry="7.5" fill="rgba(35,27,22,0.11)" />

                        <path
                          d="M122 79 H178 V94 C178 103 196 112 196 130 V351 C196 361 188 366 176 366 H124 C112 366 104 361 104 351 V130 C104 112 122 103 122 94 Z"
                          fill="url(#bn-empty-glass-sheen)"
                          stroke="rgba(35,27,22,0.20)"
                          strokeWidth="1.4"
                        />

                        <g clipPath="url(#bn-bottle-interior-clip)">
                          <rect x="102" y="97" width="96" height="273" fill="url(#bn-yogurt-liquid-grad)" />
                          <line
                            x1="104"
                            y1="97"
                            x2="196"
                            y2="97"
                            stroke={bananaLiquid.sheen}
                            strokeWidth="2.2"
                            opacity="0.88"
                          />
                          <g fill={bananaLiquid.speck} opacity="0.24">
                            <circle cx="131" cy="298" r="1.2" />
                            <circle cx="163" cy="314" r="1.1" />
                            <circle cx="146" cy="336" r="1.4" />
                            <circle cx="175" cy="285" r="1.0" />
                            <circle cx="122" cy="324" r="1.1" />
                            <circle cx="156" cy="130" r="1.2" />
                            <circle cx="135" cy="119" r="1.0" />
                            <circle cx="169" cy="135" r="1.1" />
                          </g>
                        </g>

                        <path
                          d="M126 83 H174 V95 C174 105 191 114 191 131 V346 C191 353 185 357 175 357 H125 C115 357 109 353 109 346 V131 C109 114 126 105 126 95 Z"
                          fill="none"
                          stroke="rgba(255,255,255,0.56)"
                          strokeWidth="1.05"
                        />
                        <path
                          d="M106 347 Q150 356 194 347 L194 354 Q150 364 106 354 Z"
                          fill="url(#bn-glass-heel-base)"
                          stroke="rgba(35,27,22,0.11)"
                          strokeWidth="0.7"
                        />
                        <rect x="113" y="128" width="6.5" height="216" rx="3.25" fill="rgba(255,255,255,0.52)" />
                        <rect x="183.5" y="134" width="3" height="204" rx="1.5" fill="rgba(255,255,255,0.36)" />
                        <rect
                          x="120"
                          y="80"
                          width="60"
                          height="5"
                          rx="2.5"
                          fill="rgba(255,255,255,0.78)"
                          stroke="rgba(35,27,22,0.18)"
                          strokeWidth="0.9"
                        />
                        <rect x="104.2" y="150.8" width="91.6" height="111.2" rx="2.5" fill="url(#bn-label-paper-wrap)" />

                        <path
                          d="M115 57 C115 52, 121 50, 150 50 C179 50, 185 52, 185 57 V75 H115 Z"
                          fill="url(#bn-black-cap-body)"
                        />
                        <path
                          d="M117 54 C122 50.5, 178 50.5, 183 54"
                          fill="none"
                          stroke="url(#bn-black-cap-top)"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                        />
                        <g opacity="0.72">
                          {capRibs.map((rx) => (
                            <g key={rx}>
                              <line x1={rx} y1="56.5" x2={rx} y2="74" stroke="#090808" strokeWidth="1.35" />
                              <line
                                x1={rx + 1.2}
                                y1="56.5"
                                x2={rx + 1.2}
                                y2="74"
                                stroke="rgba(255,255,255,0.16)"
                                strokeWidth="0.7"
                              />
                            </g>
                          ))}
                        </g>
                        <rect
                          x="114.5"
                          y="74.5"
                          width="71"
                          height="5.5"
                          rx="1.5"
                          fill="#161415"
                          stroke="rgba(255,255,255,0.10)"
                          strokeWidth="0.6"
                        />
                      </svg>

                      <img
                        src={bananaProduct.imageSrc}
                        alt={`${bananaProduct.name} bottle label`}
                        referrerPolicy="no-referrer"
                        loading="eager"
                        decoding="async"
                        style={{
                          clipPath: 'inset(37.75% 34.7% 34.55% 34.7% round 2px)',
                          mixBlendMode: 'multiply',
                        }}
                        className="pointer-events-none absolute inset-0 z-20 h-full w-full object-contain select-none"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Finale Centered Trio Headline & Actions */}
            {!reducedMotion && beatTrioOpacity > 0.01 && (
              <div
                aria-hidden={beatTrioOpacity < 0.08}
                style={{
                  opacity: beatTrioOpacity,
                  transform: `translate3d(0, ${beatTrioY.toFixed(1)}px, 0)`,
                }}
                className={`${
                  beatTrioOpacity < 0.08 ? 'pointer-events-none' : 'pointer-events-auto'
                } absolute inset-x-0 bottom-[6%] z-30 mx-auto max-w-4xl px-4 text-center sm:bottom-[8%]`}
              >
                <h2
                  className="font-medium tracking-tight text-[#231B16]"
                  style={{
                    fontFamily: "'Lemon', serif",
                    fontSize: '32.32px',
                    lineHeight: 0.98,
                    textWrap: 'balance',
                  }}
                >
                  3 creamies for your taste buds
                </h2>

                <p
                  className="mx-auto mt-3 max-w-xl leading-relaxed text-[#4C4039] sm:mt-4"
                  style={{
                    fontSize: '15px',
                    fontFamily: "'Lemonada', sans-serif",
                    fontWeight: 'normal',
                  }}
                >
                  {hero.subheadline} Cultured slowly with fresh pasture milk and real fruit.
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-center gap-4 sm:mt-6 sm:gap-6">
                  <button
                    type="button"
                    onClick={() => onOpenOrder()}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#2B1F19] px-6 py-2.5 text-xs font-medium text-[#FAF6F0] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#19120E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B1F19] sm:px-7 sm:py-3 sm:text-sm"
                  >
                    <span style={{ fontFamily: "'Lemonada', sans-serif" }}>Order Now</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenInquiry()}
                    style={{ fontFamily: "'Lemonada', sans-serif" }}
                    className="min-h-[44px] border-b border-[#231B16]/45 py-1 text-xs font-medium text-[#231B16] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#231B16] hover:text-[#243E2D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#243E2D] sm:text-sm"
                  >
                    {hero.secondaryCta}
                  </button>
                </div>
              </div>
            )}

            {/* Bottom Anchor Row: Centered Scroll Indicator */}
            <div className="relative z-20 flex items-end justify-center pt-2 sm:pt-4">
              {!reducedMotion && (
                <button
                  type="button"
                  onClick={() => jumpToProgress(0.14)}
                  style={{ opacity: Math.max(0, 1 - scrollProgress * 20) }}
                  aria-label="Scroll to drop fresh strawberries"
                  className={`flex flex-col items-center gap-1.5 text-[11px] font-medium tracking-[0.22em] uppercase text-[#5C4E46] transition-opacity hover:text-[#231B16] sm:gap-2 ${
                    scrollProgress > 0.05 ? 'pointer-events-none' : 'pointer-events-auto'
                  }`}
                >
                  <span>{hero.scrollPrompt}</span>
                  <span className="relative block h-6 w-[1px] bg-[#231B16]/25 sm:h-7">
                    <span
                      className="absolute top-0 left-0 h-2.5 w-[1px] bg-[#231B16]"
                      style={{
                        transform: `translateY(${(scrollProgress * 90).toFixed(1)}px)`,
                      }}
                    />
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
