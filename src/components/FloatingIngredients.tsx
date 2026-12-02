import type { IngredientTheme } from '../data/tishYogurtData';

interface FloatingIngredientsProps {
  theme: IngredientTheme;
  /** 0..1 normalized progress within this flavor's falling ingredient window */
  progress: number;
  /** Overall 0..1 scroll progress for subtle background parallax on behind-bottle items */
  globalProgress?: number;
  reducedMotion?: boolean;
}

const STRAWBERRY_CUTOUTS = [
  '/assets/aistudio/strawberry_cutout_1.png',
  '/assets/aistudio/strawberry_cutout_2.png',
  '/assets/aistudio/strawberry_cutout_3.png',
] as const;

const BANANA_CUTOUTS = [
  '/assets/aistudio/banana_cutout_1.png',
  '/assets/aistudio/banana_cutout_2.png',
  '/assets/aistudio/banana_cutout_3.png',
] as const;

interface DroppingIngredientSpec {
  id: string;
  /** Horizontal anchor across the ENTIRE screen width (0..100%) */
  xPct: number;
  /** Y position at start of drop (negative = above top edge of viewport) */
  startYPct: number;
  /** Y position at end of scroll drop (can exceed 100 to exit bottom) */
  endYPct: number;
  /** Scroll window [start, end] within normalized 0..1 rain cycle */
  scrollStart: number;
  scrollEnd: number;
  size: number;
  startAngle: number;
  endAngle: number;
  swayX: number;
  cutoutIndex: 0 | 1 | 2;
  flipX?: boolean;
  zBehind?: boolean;
}

/**
 * Overlapping strawberry rain across 0..1 of the Strawberry story window.
 */
const STRAWBERRY_DROPPING_ITEMS: DroppingIngredientSpec[] = [
  // Wave 1 (Immediate onset when scrolling starts)
  { id: 'sb-1', xPct: 8, startYPct: -10, endYPct: 110, scrollStart: 0.005, scrollEnd: 0.42, size: 62, startAngle: -24, endAngle: 32, swayX: 22, cutoutIndex: 1 },
  { id: 'sb-2', xPct: 21, startYPct: -14, endYPct: 108, scrollStart: 0.02, scrollEnd: 0.39, size: 56, startAngle: 28, endAngle: -26, swayX: -18, cutoutIndex: 2, flipX: true },
  { id: 'sb-3', xPct: 35, startYPct: -12, endYPct: 112, scrollStart: 0.01, scrollEnd: 0.45, size: 68, startAngle: -16, endAngle: 24, swayX: 16, cutoutIndex: 0 },
  { id: 'sb-4', xPct: 48, startYPct: -16, endYPct: 108, scrollStart: 0.035, scrollEnd: 0.43, size: 50, startAngle: 18, endAngle: -30, swayX: -14, cutoutIndex: 1, flipX: true, zBehind: true },
  { id: 'sb-5', xPct: 60, startYPct: -10, endYPct: 110, scrollStart: 0.015, scrollEnd: 0.41, size: 64, startAngle: -28, endAngle: 22, swayX: 18, cutoutIndex: 2 },
  { id: 'sb-6', xPct: 73, startYPct: -14, endYPct: 106, scrollStart: 0.025, scrollEnd: 0.46, size: 58, startAngle: 24, endAngle: -20, swayX: -12, cutoutIndex: 0, zBehind: true },
  { id: 'sb-7', xPct: 86, startYPct: -12, endYPct: 110, scrollStart: 0.01, scrollEnd: 0.4, size: 70, startAngle: 32, endAngle: -24, swayX: -22, cutoutIndex: 1 },
  { id: 'sb-8', xPct: 94, startYPct: -16, endYPct: 108, scrollStart: 0.05, scrollEnd: 0.48, size: 52, startAngle: -20, endAngle: 28, swayX: -16, cutoutIndex: 2, flipX: true },

  // Wave 2 (Pour & center move phase)
  { id: 'sb-9', xPct: 14, startYPct: -14, endYPct: 112, scrollStart: 0.22, scrollEnd: 0.66, size: 66, startAngle: 14, endAngle: -28, swayX: 20, cutoutIndex: 0 },
  { id: 'sb-10', xPct: 28, startYPct: -18, endYPct: 110, scrollStart: 0.25, scrollEnd: 0.69, size: 48, startAngle: -32, endAngle: 18, swayX: -15, cutoutIndex: 1, flipX: true },
  { id: 'sb-11', xPct: 42, startYPct: -12, endYPct: 112, scrollStart: 0.2, scrollEnd: 0.63, size: 60, startAngle: 22, endAngle: -22, swayX: 14, cutoutIndex: 2, zBehind: true },
  { id: 'sb-12', xPct: 54, startYPct: -16, endYPct: 108, scrollStart: 0.27, scrollEnd: 0.71, size: 54, startAngle: -18, endAngle: 30, swayX: -18, cutoutIndex: 0 },
  { id: 'sb-13', xPct: 67, startYPct: -14, endYPct: 110, scrollStart: 0.23, scrollEnd: 0.67, size: 58, startAngle: 16, endAngle: -26, swayX: 16, cutoutIndex: 1 },
  { id: 'sb-14', xPct: 80, startYPct: -18, endYPct: 112, scrollStart: 0.29, scrollEnd: 0.73, size: 54, startAngle: -26, endAngle: 20, swayX: -14, cutoutIndex: 2, flipX: true },
  { id: 'sb-15', xPct: 90, startYPct: -12, endYPct: 108, scrollStart: 0.31, scrollEnd: 0.75, size: 62, startAngle: 20, endAngle: -32, swayX: -20, cutoutIndex: 0 },
  { id: 'sb-16', xPct: 5, startYPct: -14, endYPct: 110, scrollStart: 0.34, scrollEnd: 0.78, size: 52, startAngle: -14, endAngle: 26, swayX: 18, cutoutIndex: 2 },

  // Wave 3 (Centered bottle + diagonal FRESH / CREAMY / DELICIOUS phase)
  { id: 'sb-17', xPct: 11, startYPct: -14, endYPct: 112, scrollStart: 0.51, scrollEnd: 0.93, size: 64, startAngle: -20, endAngle: 28, swayX: 20, cutoutIndex: 1 },
  { id: 'sb-18', xPct: 26, startYPct: -12, endYPct: 110, scrollStart: 0.55, scrollEnd: 0.95, size: 56, startAngle: 24, endAngle: -22, swayX: -16, cutoutIndex: 0 },
  { id: 'sb-19', xPct: 39, startYPct: -16, endYPct: 110, scrollStart: 0.58, scrollEnd: 0.96, size: 52, startAngle: -16, endAngle: 24, swayX: 14, cutoutIndex: 2, zBehind: true },
  { id: 'sb-20', xPct: 52, startYPct: -14, endYPct: 108, scrollStart: 0.54, scrollEnd: 0.91, size: 60, startAngle: 18, endAngle: -28, swayX: -18, cutoutIndex: 1, flipX: true, zBehind: true },
  { id: 'sb-21', xPct: 65, startYPct: -12, endYPct: 112, scrollStart: 0.57, scrollEnd: 0.96, size: 58, startAngle: -24, endAngle: 20, swayX: 18, cutoutIndex: 2 },
  { id: 'sb-22', xPct: 78, startYPct: -16, endYPct: 110, scrollStart: 0.61, scrollEnd: 0.97, size: 66, startAngle: 26, endAngle: -24, swayX: -20, cutoutIndex: 0 },
  { id: 'sb-23', xPct: 91, startYPct: -12, endYPct: 108, scrollStart: 0.56, scrollEnd: 0.94, size: 54, startAngle: -18, endAngle: 30, swayX: -14, cutoutIndex: 1 },
  { id: 'sb-24', xPct: 18, startYPct: -16, endYPct: 108, scrollStart: 0.64, scrollEnd: 0.98, size: 58, startAngle: 14, endAngle: -26, swayX: 16, cutoutIndex: 2, flipX: true },
  { id: 'sb-25', xPct: 83, startYPct: -14, endYPct: 108, scrollStart: 0.67, scrollEnd: 0.99, size: 60, startAngle: -22, endAngle: 22, swayX: -16, cutoutIndex: 0 },
];

/**
 * Overlapping banana rain across the full viewport width as the Banana bottle descends.
 * Wave 2 extends past 1.0 so bananas remain visibly suspended mid-fall when reaching the stage end.
 */
const BANANA_DROPPING_ITEMS: DroppingIngredientSpec[] = [
  // Wave 1: First full-width cascade entering immediately as Vanilla fades
  { id: 'bn-1', xPct: 7, startYPct: -14, endYPct: 114, scrollStart: 0.01, scrollEnd: 0.72, size: 92, startAngle: -26, endAngle: 28, swayX: 20, cutoutIndex: 0 },
  { id: 'bn-2', xPct: 19, startYPct: -16, endYPct: 112, scrollStart: 0.04, scrollEnd: 0.78, size: 64, startAngle: 22, endAngle: -30, swayX: -16, cutoutIndex: 2, flipX: true },
  { id: 'bn-3', xPct: 31, startYPct: -18, endYPct: 114, scrollStart: 0.02, scrollEnd: 0.74, size: 84, startAngle: -18, endAngle: 24, swayX: 18, cutoutIndex: 1 },
  { id: 'bn-4', xPct: 44, startYPct: -14, endYPct: 112, scrollStart: 0.06, scrollEnd: 0.82, size: 58, startAngle: 16, endAngle: -24, swayX: -14, cutoutIndex: 2, zBehind: true },
  { id: 'bn-5', xPct: 57, startYPct: -16, endYPct: 114, scrollStart: 0.03, scrollEnd: 0.76, size: 88, startAngle: 24, endAngle: -22, swayX: 16, cutoutIndex: 0, flipX: true, zBehind: true },
  { id: 'bn-6', xPct: 70, startYPct: -14, endYPct: 112, scrollStart: 0.05, scrollEnd: 0.8, size: 78, startAngle: -20, endAngle: 26, swayX: -18, cutoutIndex: 1 },
  { id: 'bn-7', xPct: 83, startYPct: -16, endYPct: 114, scrollStart: 0.01, scrollEnd: 0.71, size: 62, startAngle: 30, endAngle: -28, swayX: -14, cutoutIndex: 2 },
  { id: 'bn-8', xPct: 93, startYPct: -14, endYPct: 112, scrollStart: 0.07, scrollEnd: 0.84, size: 86, startAngle: -24, endAngle: 20, swayX: -20, cutoutIndex: 0 },

  // Wave 2: Continuous upper-to-mid cascade remaining in view through scrollProgress = 1.0
  { id: 'bn-9', xPct: 12, startYPct: -16, endYPct: 112, scrollStart: 0.28, scrollEnd: 1.08, size: 80, startAngle: 14, endAngle: -22, swayX: 18, cutoutIndex: 1, flipX: true },
  { id: 'bn-10', xPct: 25, startYPct: -14, endYPct: 110, scrollStart: 0.34, scrollEnd: 1.15, size: 60, startAngle: -28, endAngle: 18, swayX: -16, cutoutIndex: 2 },
  { id: 'bn-11', xPct: 38, startYPct: -18, endYPct: 112, scrollStart: 0.3, scrollEnd: 1.12, size: 90, startAngle: 20, endAngle: -26, swayX: 14, cutoutIndex: 0 },
  { id: 'bn-12', xPct: 50, startYPct: -16, endYPct: 110, scrollStart: 0.38, scrollEnd: 1.22, size: 66, startAngle: -16, endAngle: 28, swayX: -14, cutoutIndex: 2, zBehind: true },
  { id: 'bn-13', xPct: 62, startYPct: -14, endYPct: 112, scrollStart: 0.32, scrollEnd: 1.16, size: 82, startAngle: 18, endAngle: -24, swayX: 16, cutoutIndex: 1, zBehind: true },
  { id: 'bn-14', xPct: 75, startYPct: -16, endYPct: 110, scrollStart: 0.4, scrollEnd: 1.24, size: 88, startAngle: -22, endAngle: 22, swayX: -18, cutoutIndex: 0, flipX: true },
  { id: 'bn-15', xPct: 88, startYPct: -14, endYPct: 112, scrollStart: 0.36, scrollEnd: 1.18, size: 62, startAngle: 24, endAngle: -28, swayX: -16, cutoutIndex: 2 },
  { id: 'bn-16', xPct: 6, startYPct: -14, endYPct: 110, scrollStart: 0.46, scrollEnd: 1.32, size: 64, startAngle: -18, endAngle: 26, swayX: 16, cutoutIndex: 2 },
  { id: 'bn-17', xPct: 47, startYPct: -16, endYPct: 112, scrollStart: 0.52, scrollEnd: 1.38, size: 78, startAngle: 22, endAngle: -18, swayX: -14, cutoutIndex: 1 },
  { id: 'bn-18', xPct: 92, startYPct: -14, endYPct: 110, scrollStart: 0.48, scrollEnd: 1.34, size: 80, startAngle: -26, endAngle: 20, swayX: -18, cutoutIndex: 0 },
];

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function easeInOutQuad(x: number): number {
  return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
}

function VanillaSvg({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      className="drop-shadow-[0_10px_16px_rgba(74,52,26,0.14)]"
    >
      <path d="M16 62C28 48 44 33 64 20" stroke="#3E2719" strokeWidth="4.2" strokeLinecap="round" />
      <path d="M22 66C36 53 50 40 67 27" stroke="#573926" strokeWidth="3.4" strokeLinecap="round" />
      <g transform="translate(38 38)">
        <ellipse cx="0" cy="-14" rx="7" ry="13" fill="#FFFDF7" stroke="#E7DEC8" strokeWidth="1" />
        <ellipse cx="13" cy="-4" rx="7" ry="13" transform="rotate(72 13 -4)" fill="#FFFDF7" stroke="#E7DEC8" strokeWidth="1" />
        <ellipse cx="8" cy="11" rx="7" ry="13" transform="rotate(144 8 11)" fill="#FCF7EA" stroke="#E7DEC8" strokeWidth="1" />
        <ellipse cx="-8" cy="11" rx="7" ry="13" transform="rotate(-144 -8 11)" fill="#FCF7EA" stroke="#E7DEC8" strokeWidth="1" />
        <ellipse cx="-13" cy="-4" rx="7" ry="13" transform="rotate(-72 -13 -4)" fill="#FFFDF7" stroke="#E7DEC8" strokeWidth="1" />
        <circle cx="0" cy="0" r="6" fill="#E8C66B" />
        <circle cx="0" cy="0" r="2.8" fill="#B8872E" />
      </g>
    </svg>
  );
}

export function FloatingIngredients({
  theme,
  progress,
  globalProgress,
  reducedMotion = false,
}: FloatingIngredientsProps) {
  if (reducedMotion || progress <= 0 || (theme !== 'banana' && progress >= 1)) {
    return null;
  }

  const items =
    theme === 'banana' ? BANANA_DROPPING_ITEMS : STRAWBERRY_DROPPING_ITEMS;
  const cutouts =
    theme === 'banana' ? BANANA_CUTOUTS : STRAWBERRY_CUTOUTS;
  const shadowColor =
    theme === 'banana' ? 'rgba(122, 92, 20, 0.22)' : 'rgba(92, 26, 24, 0.2)';
  const shadowColorBehind =
    theme === 'banana' ? 'rgba(122, 92, 20, 0.14)' : 'rgba(92, 26, 24, 0.14)';

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {items.map((item) => {
        const rawT = clamp01(
          (progress - item.scrollStart) / (item.scrollEnd - item.scrollStart)
        );
        const dropT = easeInOutQuad(rawT);

        const enterOpacity = clamp01((progress - item.scrollStart) / 0.05);
        const exitOpacity = 1 - clamp01((rawT - 0.9) / 0.1);
        const opacity = enterOpacity * exitOpacity;

        if (opacity <= 0.01) {
          return null;
        }

        const currentY = item.startYPct + (item.endYPct - item.startYPct) * dropT;
        const translateX = Math.sin(dropT * Math.PI * 1.4) * item.swayX;
        const parallaxY = item.zBehind ? (globalProgress ?? progress) * 34 : 0;
        const rotate = item.startAngle + (item.endAngle - item.startAngle) * dropT;
        const baseScale = 0.85 + 0.15 * clamp01(rawT * 2);
        const scale = item.zBehind ? baseScale * 0.88 : baseScale;
        const flipScaleX = item.flipX ? -scale : scale;

        const computedZIndex =
          theme === 'banana'
            ? item.zBehind
              ? 4
              : 6
            : item.zBehind
              ? 5
              : 25;

        return (
          <div
            key={item.id}
            style={{
              left: `${item.xPct}%`,
              top: `${currentY.toFixed(2)}%`,
              opacity: item.zBehind ? opacity * 0.84 : opacity,
              zIndex: computedZIndex,
              transform: `translate3d(${translateX.toFixed(1)}px, ${parallaxY.toFixed(
                1
              )}px, 0) rotate(${rotate.toFixed(1)}deg) scale(${flipScaleX.toFixed(
                3
              )}, ${scale.toFixed(3)})`,
              willChange: 'transform, opacity, top',
            }}
            className="absolute -translate-x-1/2 -translate-y-1/2"
          >
            {(theme === 'strawberry' || theme === 'banana') && (
              <img
                src={cutouts[item.cutoutIndex]}
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                loading="eager"
                decoding="async"
                draggable={false}
                style={{
                  width: `${item.size}px`,
                  height: `${item.size}px`,
                  filter: item.zBehind
                    ? `blur(0.6px) drop-shadow(0 10px 14px ${shadowColorBehind})`
                    : `drop-shadow(0 12px 16px ${shadowColor})`,
                }}
                className="object-contain select-none"
              />
            )}
            {theme === 'vanilla' && <VanillaSvg size={item.size} />}
          </div>
        );
      })}
    </div>
  );
}
