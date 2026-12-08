import React from 'react';

interface PressedFlowerBackdropProps {
  /**
   * 'home'   - curated airy pressed-flower paper-lantern scatter (pansies, hydrangeas, ferns)
   * 'subtle' - softer framing for category pages
   * 'mixed'  - rich multi-species pressed botanicals (chamomile, blush cosmos, lavender sprig, golden buttercup, pansy, fern) for Article & About pages
   */
  variant?: 'home' | 'subtle' | 'mixed';
}

type PansyTone = 'periwinkle' | 'lilac' | 'twilight';

const PANSY_PALETTES: Record<
  PansyTone,
  { core: string; mid: string; outer: string; tip: string; lowerCore: string; lowerMid: string; vein: string }
> = {
  periwinkle: {
    core: '#545694',
    mid: '#7E82BC',
    outer: '#AEB3DA',
    tip: '#D1D4EC',
    lowerCore: '#343263',
    lowerMid: '#6E72AF',
    vein: '#43457A',
  },
  lilac: {
    core: '#65518E',
    mid: '#9280B8',
    outer: '#BEB2DA',
    tip: '#DBD4EC',
    lowerCore: '#3E2D5F',
    lowerMid: '#7F6DA8',
    vein: '#4F3E75',
  },
  twilight: {
    core: '#4D477F',
    mid: '#7772AD',
    outer: '#A7A3CF',
    tip: '#CCC9E6',
    lowerCore: '#2F2854',
    lowerMid: '#66609B',
    vein: '#3C366B',
  },
};

/** 1. Pressed Blue-Violet Pansy (蓝紫色三色堇压花) */
const PressedPansy: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  opacity?: number;
  tone?: PansyTone;
  idSuffix: string;
}> = ({ x, y, scale = 1, rotate = 0, opacity = 0.42, tone = 'lilac', idSuffix }) => {
  const pal = PANSY_PALETTES[tone];
  const petalGrad = `pansy-petal-${idSuffix}`;
  const lowerGrad = `pansy-lower-${idSuffix}`;

  return (
    <g
      transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}
      opacity={opacity}
      style={{ mixBlendMode: 'multiply' }}
    >
      <defs>
        <radialGradient id={petalGrad} cx="50%" cy="68%" r="65%">
          <stop offset="0%" stopColor={pal.core} stopOpacity="0.9" />
          <stop offset="48%" stopColor={pal.mid} stopOpacity="0.7" />
          <stop offset="86%" stopColor={pal.outer} stopOpacity="0.5" />
          <stop offset="100%" stopColor={pal.tip} stopOpacity="0.26" />
        </radialGradient>
        <radialGradient id={lowerGrad} cx="50%" cy="28%" r="72%">
          <stop offset="0%" stopColor={pal.lowerCore} stopOpacity="0.94" />
          <stop offset="38%" stopColor={pal.lowerMid} stopOpacity="0.76" />
          <stop offset="82%" stopColor={pal.outer} stopOpacity="0.52" />
          <stop offset="100%" stopColor={pal.tip} stopOpacity="0.28" />
        </radialGradient>
      </defs>

      <path d="M -4,-6 C -26,-16 -46,-46 -32,-68 C -16,-86 12,-76 12,-46 C 12,-24 4,-12 -4,-6 Z" fill={`url(#${petalGrad})`} stroke={pal.vein} strokeWidth="0.55" strokeOpacity="0.34" />
      <path d="M 4,-6 C 26,-16 46,-46 32,-68 C 16,-86 -12,-76 -12,-46 C -12,-24 -4,-12 4,-6 Z" fill={`url(#${petalGrad})`} stroke={pal.vein} strokeWidth="0.55" strokeOpacity="0.34" />
      <path d="M -6,2 C -26,-16 -64,-20 -72,4 C -78,26 -54,48 -28,38 C -14,32 -8,18 -6,2 Z" fill={`url(#${petalGrad})`} stroke={pal.vein} strokeWidth="0.55" strokeOpacity="0.3" />
      <path d="M 6,2 C 26,-16 64,-20 72,4 C 78,26 54,48 28,38 C 14,32 8,18 6,2 Z" fill={`url(#${petalGrad})`} stroke={pal.vein} strokeWidth="0.55" strokeOpacity="0.3" />
      <path d="M 0,6 C -24,10 -46,32 -38,58 C -30,78 -10,82 0,76 C 10,82 30,78 38,58 C 46,32 24,10 0,6 Z" fill={`url(#${lowerGrad})`} stroke={pal.vein} strokeWidth="0.55" strokeOpacity="0.34" />

      <g stroke={pal.vein} strokeWidth="0.6" strokeLinecap="round" fill="none" opacity="0.32">
        <path d="M -4,-6 Q -18,-32 -24,-58 M 4,-6 Q 18,-32 24,-58" />
        <path d="M -8,4 Q -36,0 -60,8 M 8,4 Q 36,0 60,8" />
        <path d="M 0,10 Q -14,38 -22,64 M 0,10 Q 14,38 22,64 M 0,10 L 0,68" />
      </g>

      <g fill={pal.lowerCore} opacity="0.7">
        <ellipse cx="-16" cy="8" rx="13.5" ry="7.8" transform="rotate(-14 -16 8)" />
        <ellipse cx="16" cy="8" rx="13.5" ry="7.8" transform="rotate(14 16 8)" />
        <path d="M 0,8 C -14,14 -18,32 -8,42 C -2,46 2,46 8,42 C 18,32 14,14 0,8 Z" />
      </g>
      <g stroke={pal.lowerCore} strokeWidth="1.1" strokeLinecap="round" opacity="0.6">
        <path d="M -4,2 L -27,-3 M -4,6 L -29,12 M 4,2 L 27,-3 M 4,6 L 29,12 M 0,10 L 0,43" />
      </g>
      <ellipse cx="0" cy="6" rx="7.2" ry="5.8" fill="#F2DF99" opacity="0.9" />
      <circle cx="0" cy="4.5" r="2.7" fill="#D59F3E" opacity="0.9" />
    </g>
  );
};

/** 2. Translucent Pressed Cream 4-Petal Hydrangea (米白绣球小花) */
const PressedHydrangea: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  opacity?: number;
}> = ({ x, y, scale = 1, rotate = 0, opacity = 0.58 }) => (
  <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`} opacity={opacity}>
    {[0, 90, 180, 270].map((deg) => (
      <g key={deg} transform={`rotate(${deg})`}>
        <path
          d="M 0,-3 C -12,-10 -20,-24 -12,-34 C -4,-42 4,-42 12,-34 C 20,-24 12,-10 0,-3 Z"
          fill="#EFE5C9"
          fillOpacity="0.64"
          stroke="#B5A47E"
          strokeWidth="0.75"
          strokeOpacity="0.46"
        />
        <path d="M 0,-5 L 0,-31" stroke="#C2B28D" strokeWidth="0.55" strokeLinecap="round" opacity="0.45" />
      </g>
    ))}
    <circle cx="0" cy="0" r="3.4" fill="#B8A374" opacity="0.72" />
    <circle cx="0" cy="0" r="1.4" fill="#FAF4E4" opacity="0.85" />
  </g>
);

/** 3. Pressed Wild Chamomile / Daisy (干压洋甘菊/小雏菊) */
const PressedChamomile: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  opacity?: number;
}> = ({ x, y, scale = 1, rotate = 0, opacity = 0.52 }) => (
  <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`} opacity={opacity}>
    {/* Delicate stem peeking out */}
    <path d="M 0,12 Q 8,44 2,74" fill="none" stroke="#7A8659" strokeWidth="1.4" strokeLinecap="round" opacity="0.65" />
    {/* 12 radiating slender ivory petals */}
    {Array.from({ length: 12 }).map((_, i) => (
      <ellipse
        key={i}
        cx="0"
        cy="-24"
        rx="5.2"
        ry="15.5"
        fill="#FBF7EC"
        fillOpacity="0.82"
        stroke="#C5B692"
        strokeWidth="0.65"
        transform={`rotate(${i * 30})`}
      />
    ))}
    {/* Warm golden-amber pollen disk */}
    <circle cx="0" cy="0" r="10.5" fill="#D5AE56" opacity="0.88" />
    <circle cx="-2" cy="-2" r="5.5" fill="#E7C874" opacity="0.72" />
  </g>
);

/** 4. Pressed Blush Cosmos / Sakura Blossom (樱粉波斯菊/秋英压花) */
const PressedCosmos: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  opacity?: number;
  idSuffix: string;
}> = ({ x, y, scale = 1, rotate = 0, opacity = 0.44, idSuffix }) => {
  const gId = `cosmos-grad-${idSuffix}`;
  return (
    <g
      transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}
      opacity={opacity}
      style={{ mixBlendMode: 'multiply' }}
    >
      <defs>
        <radialGradient id={gId} cx="50%" cy="80%" r="75%">
          <stop offset="0%" stopColor="#B86B6E" stopOpacity="0.88" />
          <stop offset="55%" stopColor="#D7999C" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#EED0CF" stopOpacity="0.34" />
        </radialGradient>
      </defs>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <path
          key={deg}
          d="M 0,-4 C -10,-16 -16,-38 -9,-52 C -4,-56 -1,-50 0,-52 C 1,-50 4,-56 9,-52 C 16,-38 10,-16 0,-4 Z"
          fill={`url(#${gId})`}
          stroke="#A8656A"
          strokeWidth="0.5"
          strokeOpacity="0.32"
          transform={`rotate(${deg})`}
        />
      ))}
      <circle cx="0" cy="0" r="9.5" fill="#CFA155" opacity="0.88" />
      <circle cx="0" cy="0" r="4.5" fill="#8E6330" opacity="0.55" />
    </g>
  );
};

/** 5. Pressed Dried Lavender / Sage Flower Sprig (干压薰衣草花穗) */
const PressedLavender: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  opacity?: number;
}> = ({ x, y, scale = 1, rotate = 0, opacity = 0.42 }) => {
  const buds = [-26, -42, -58, -74, -90, -104, -118, -130];
  return (
    <g
      transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}
      opacity={opacity}
      style={{ mixBlendMode: 'multiply' }}
    >
      <path d="M 0,40 Q 4,-45 -2,-142" fill="none" stroke="#6D7A58" strokeWidth="1.5" strokeLinecap="round" />
      {buds.map((by, idx) => {
        const s = 1 - idx * 0.06;
        return (
          <g key={idx} transform={`translate(${idx % 2 === 0 ? 1 : -1}, ${by})`}>
            <ellipse cx="-6" cy="0" rx={4.5 * s} ry={7.5 * s} fill="#8979AC" opacity="0.78" transform="rotate(-24 -6 0)" />
            <ellipse cx="6" cy="-3" rx={4.5 * s} ry={7.5 * s} fill="#9D8EBF" opacity="0.74" transform="rotate(24 6 -3)" />
            <ellipse cx="0" cy="-5" rx={3.8 * s} ry={6.5 * s} fill="#76649B" opacity="0.82" />
          </g>
        );
      })}
      <ellipse cx="-2" cy="-144" rx="3.2" ry="6" fill="#8B7BB0" opacity="0.8" />
    </g>
  );
};

/** 6. Pressed Warm Buttercup / Golden Poppy Floret (暖黄干压小花) */
const PressedButtercup: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  opacity?: number;
}> = ({ x, y, scale = 1, rotate = 0, opacity = 0.45 }) => (
  <g
    transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}
    opacity={opacity}
    style={{ mixBlendMode: 'multiply' }}
  >
    {[0, 72, 144, 216, 288].map((deg) => (
      <path
        key={deg}
        d="M 0,-3 C -14,-10 -24,-28 -14,-40 C -5,-48 5,-48 14,-40 C 24,-28 14,-10 0,-3 Z"
        fill="#E4C770"
        fillOpacity="0.68"
        stroke="#B6933E"
        strokeWidth="0.6"
        strokeOpacity="0.4"
        transform={`rotate(${deg})`}
      />
    ))}
    <circle cx="0" cy="0" r="6.5" fill="#9E7628" opacity="0.72" />
  </g>
);

/** 7. Pressed Feathery Olive Fern Frond (干压橄榄绿蕨叶) */
const PressedFern: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  flipX?: boolean;
  opacity?: number;
}> = ({ x, y, scale = 1, rotate = 0, flipX = false, opacity = 0.36 }) => {
  const levels = [
    { y: -24, size: 1.05, tilt: -22 },
    { y: -52, size: 1.12, tilt: -25 },
    { y: -82, size: 1.04, tilt: -28 },
    { y: -112, size: 0.94, tilt: -30 },
    { y: -140, size: 0.84, tilt: -32 },
    { y: -166, size: 0.72, tilt: -34 },
    { y: -188, size: 0.58, tilt: -36 },
  ];

  return (
    <g
      transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${flipX ? -scale : scale}, ${scale})`}
      opacity={opacity}
      style={{ mixBlendMode: 'multiply' }}
    >
      <path d="M 0,18 Q 6,-85 -2,-212" fill="none" stroke="#626F45" strokeWidth="1.75" strokeLinecap="round" />
      {levels.map((lv, idx) => (
        <g key={idx}>
          <g transform={`translate(${idx < 3 ? 2 : 0}, ${lv.y}) rotate(${lv.tilt}) scale(${lv.size})`}>
            <path d="M 0,0 C -10,-6 -24,-9 -42,-4 C -30,2 -22,5 -12,4 C -6,3 -2,2 0,0 Z" fill="#6C7A4D" opacity="0.86" />
          </g>
          <g transform={`translate(${idx < 3 ? 2 : 0}, ${lv.y - 6}) rotate(${-lv.tilt}) scale(${-lv.size}, ${lv.size})`}>
            <path d="M 0,0 C -10,-6 -24,-9 -42,-4 C -30,2 -22,5 -12,4 C -6,3 -2,2 0,0 Z" fill="#657448" opacity="0.84" />
          </g>
        </g>
      ))}
      <path d="M -2,-206 C -8,-216 -4,-226 0,-232 C 4,-224 6,-214 -2,-206 Z" fill="#6F7D50" />
    </g>
  );
};

export const PressedFlowerBackdrop: React.FC<PressedFlowerBackdropProps> = ({ variant = 'home' }) => {
  const isHome = variant === 'home';
  const isSubtle = variant === 'subtle';
  const isMixed = variant === 'mixed';
  const k = isHome ? 1 : 0.82;
  const mk = isHome ? 1 : 0.86;

  return (
    <div className="pressed-lantern-backdrop" aria-hidden="true">
      <div className={`lantern-warm-glow ${!isHome ? 'lantern-warm-glow--subtle' : ''}`} />

      {/* Desktop landscape pressed-flower composition (1440 x 900) */}
      <svg className="pressed-lantern-svg pressed-lantern-svg--desktop" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        <defs>
          <filter id="paper-embedded-soft" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="0.45" />
          </filter>
        </defs>

        <g filter="url(#paper-embedded-soft)">
          {isMixed ? (
            /* === MIXED BOTANICAL HERBARIUM VARIANT FOR ARTICLE & ABOUT PAGES === */
            <>
              {/* Left margin mixed pressed flowers (blush cosmos, chamomile, lavender, olive fern) */}
              <PressedFern x={64} y={360} scale={0.86} rotate={20} opacity={0.28} />
              <PressedCosmos x={118} y={168} scale={0.82} rotate={-14} opacity={0.38} idSuffix="art-c1" />
              <PressedChamomile x={86} y={495} scale={0.84} rotate={18} opacity={0.5} />
              <PressedLavender x={102} y={785} scale={0.95} rotate={12} opacity={0.38} />
              <PressedButtercup x={178} y={672} scale={0.62} rotate={-22} opacity={0.4} />
              <PressedHydrangea x={192} y={292} scale={0.56} rotate={15} opacity={0.48} />

              {/* Right margin mixed pressed flowers (golden buttercup, pansy, chamomile, cosmos, fern) */}
              <PressedLavender x={1354} y={248} scale={0.92} rotate={-18} opacity={0.36} />
              <PressedButtercup x={1312} y={392} scale={0.76} rotate={24} opacity={0.42} />
              <PressedPansy x={1346} y={612} scale={0.72} rotate={-20} opacity={0.36} tone="periwinkle" idSuffix="art-p1" />
              <PressedCosmos x={1282} y={796} scale={0.76} rotate={26} opacity={0.36} idSuffix="art-c2" />
              <PressedChamomile x={1376} y={138} scale={0.66} rotate={-16} opacity={0.46} />
              <PressedFern x={1384} y={880} scale={0.9} rotate={-18} flipX opacity={0.3} />
              <PressedHydrangea x={1242} y={512} scale={0.52} rotate={-12} opacity={0.46} />
            </>
          ) : (
            /* === HOMEPAGE & CATEGORY CURATED PAPER-LANTERN SCATTER === */
            <>
              <PressedFern x={72} y={332} scale={0.84} rotate={24} opacity={0.3 * k} />
              <PressedFern x={478} y={916} scale={0.92} rotate={-7} opacity={0.32 * k} />
              {isHome && <PressedFern x={1038} y={540} scale={0.72} rotate={18} opacity={0.23} />}
              <PressedFern x={1352} y={892} scale={1.0} rotate={-16} flipX opacity={0.36 * k} />

              <PressedPansy x={248} y={132} scale={0.78} rotate={-24} opacity={0.42 * k} tone="periwinkle" idSuffix="top-left" />
              {isHome && (
                /* Center-left swapped to warm golden pressed buttercup (暖黄干压小花) */
                <PressedButtercup x={374} y={446} scale={0.92} rotate={15} opacity={0.46} />
              )}
              {/* Upper-right swapped to pressed wild chamomile (干压洋甘菊) */}
              <PressedChamomile x={1146} y={162} scale={1.12} rotate={18} opacity={0.56 * k} />
              {isHome && (
                <PressedPansy x={822} y={816} scale={0.78} rotate={-19} opacity={0.39} tone="periwinkle" idSuffix="bottom-center-right" />
              )}

              <PressedHydrangea x={136} y={226} scale={0.68} rotate={-18} opacity={0.58 * k} />
              <PressedHydrangea x={624} y={68} scale={0.5} rotate={12} opacity={0.46 * k} />
              <PressedHydrangea x={1264} y={242} scale={0.7} rotate={20} opacity={0.56 * k} />
              {isHome && (
                <>
                  <PressedHydrangea x={572} y={466} scale={0.7} rotate={-16} opacity={0.58} />
                  <PressedHydrangea x={942} y={444} scale={0.62} rotate={30} opacity={0.52} />
                </>
              )}
              <PressedHydrangea x={212} y={834} scale={0.64} rotate={-10} opacity={0.56 * k} />
              {isHome && (
                <>
                  <PressedHydrangea x={696} y={844} scale={0.62} rotate={14} opacity={0.54} />
                  <PressedHydrangea x={1192} y={824} scale={0.64} rotate={18} opacity={0.56} />
                </>
              )}

              {/* Extra 4 lush pressed blossoms for subcategory pages (blush cosmos, golden buttercup, lavender, pansy) */}
              {isSubtle && (
                <>
                  <PressedCosmos x={138} y={488} scale={0.86} rotate={-16} opacity={0.4} idSuffix="cat-c1" />
                  <PressedButtercup x={286} y={692} scale={0.88} rotate={18} opacity={0.44} />
                  <PressedLavender x={1302} y={452} scale={0.96} rotate={-16} opacity={0.4} />
                  <PressedPansy x={1172} y={718} scale={0.82} rotate={22} opacity={0.42} tone="lilac" idSuffix="cat-p2" />
                </>
              )}
            </>
          )}
        </g>
      </svg>

      {/* Mobile portrait pressed-flower composition (420 x 880, brought inward so every blossom shines on phones) */}
      <svg className="pressed-lantern-svg pressed-lantern-svg--mobile" viewBox="0 0 420 880" preserveAspectRatio="xMidYMid slice">
        <defs>
          <filter id="paper-embedded-soft-mobile" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="0.4" />
          </filter>
        </defs>

        <g filter="url(#paper-embedded-soft-mobile)">
          {isMixed ? (
            /* === MOBILE MIXED HERBARIUM (Articles, About, Guestbook) === */
            <>
              <PressedFern x={36} y={260} scale={0.66} rotate={22} opacity={0.32} />
              <PressedCosmos x={78} y={118} scale={0.72} rotate={-14} opacity={0.42} idSuffix="m-art-c1" />
              <PressedChamomile x={346} y={136} scale={0.82} rotate={18} opacity={0.54} />
              <PressedHydrangea x={208} y={88} scale={0.48} rotate={14} opacity={0.5} />

              <PressedLavender x={366} y={392} scale={0.78} rotate={-16} opacity={0.4} />
              <PressedButtercup x={72} y={418} scale={0.72} rotate={20} opacity={0.46} />
              <PressedHydrangea x={224} y={356} scale={0.5} rotate={-18} opacity={0.48} />

              <PressedPansy x={338} y={626} scale={0.68} rotate={-20} opacity={0.42} tone="periwinkle" idSuffix="m-art-p1" />
              <PressedChamomile x={76} y={672} scale={0.76} rotate={-14} opacity={0.5} />
              <PressedCosmos x={218} y={766} scale={0.68} rotate={22} opacity={0.38} idSuffix="m-art-c2" />
              <PressedFern x={386} y={848} scale={0.7} rotate={-16} flipX opacity={0.32} />
            </>
          ) : (
            /* === MOBILE HOMEPAGE & CATEGORY PAPER-LANTERN SCATTER === */
            <>
              {/* Upper shoulders beside the centered Polaroid */}
              <PressedFern x={28} y={268} scale={0.68} rotate={22} opacity={0.34 * mk} />
              <PressedPansy x={68} y={128} scale={0.72} rotate={-22} opacity={0.48 * mk} tone="periwinkle" idSuffix="m-top-left" />
              <PressedHydrangea x={128} y={68} scale={0.48} rotate={-12} opacity={0.56 * mk} />
              <PressedChamomile x={352} y={144} scale={0.94} rotate={18} opacity={0.62 * mk} />
              <PressedHydrangea x={372} y={248} scale={0.54} rotate={20} opacity={0.56 * mk} />

              {/* Inward center-mid blossoms peeking through open linen breathing room */}
              <PressedButtercup x={66} y={404} scale={0.78} rotate={15} opacity={0.52 * mk} />
              <PressedHydrangea x={214} y={318} scale={0.54} rotate={-16} opacity={0.54 * mk} />
              <PressedFern x={390} y={474} scale={0.72} rotate={-18} flipX opacity={0.34 * mk} />

              {/* Lower-mid blossoms around mobile category leaves & feed */}
              <PressedPansy x={338} y={624} scale={0.72} rotate={-18} opacity={0.46 * mk} tone="lilac" idSuffix="m-mid-right" />
              <PressedChamomile x={74} y={680} scale={0.82} rotate={-16} opacity={0.58 * mk} />
              <PressedHydrangea x={218} y={556} scale={0.52} rotate={24} opacity={0.52 * mk} />
              <PressedButtercup x={194} y={764} scale={0.66} rotate={-14} opacity={0.46 * mk} />
              <PressedFern x={46} y={848} scale={0.68} rotate={12} opacity={0.34 * mk} />

              {/* Extra 4 pressed blossoms for subcategory pages on mobile portrait */}
              {isSubtle && (
                <>
                  <PressedCosmos x={62} y={288} scale={0.68} rotate={-16} opacity={0.42} idSuffix="m-cat-c1" />
                  <PressedLavender x={364} y={362} scale={0.76} rotate={-18} opacity={0.4} />
                  <PressedCosmos x={332} y={506} scale={0.62} rotate={22} opacity={0.38} idSuffix="m-cat-c2" />
                  <PressedButtercup x={352} y={748} scale={0.68} rotate={20} opacity={0.46} />
                </>
              )}
            </>
          )}
        </g>
      </svg>
    </div>
  );
};
