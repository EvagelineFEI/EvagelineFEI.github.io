import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CATEGORIES, CategoryMeta } from '../data/categories';
import { formatPostDate, getPostsByCategory } from '../data/posts';
import { assetUrl } from '../utils/assetUrl';
import { useLang } from '../i18n/LanguageContext';

interface WatercolorLeafPlacement {
  category: CategoryMeta;
  /** Exact node along the undulating wavy botanical vine */
  anchorX: number;
  anchorY: number;
  /** Natural growth angle from stem node (degrees) */
  baseAngle: number;
  /** Upward (-1) out of wave trough, or downward (+1) hanging from wave crest */
  dir: -1 | 1;
  scale: number;
  swayIdx: number;
  variant: 'laurel' | 'ginkgo' | 'magnolia' | 'eucalyptus';
  washPrimary: [string, string, string];
  washEdgeRim: string;
  inkStroke: string;
  previewPos: { left: string; top: string };
  labelOffset: { x: number; y: number };
}

/**
 * Rhythmic Wavy Botanical Vine Geometry (viewBox 0 0 1200 440):
 * - Enters left at (18, 280), dips smoothly into Wave 1 Trough around (215, 338)
 * - Rises gracefully to Wave 1 Crest around (485, 168)
 * - Sweeps smoothly down into Wave 2 Trough around (755, 302)
 * - Rises again to Wave 2 Crest around (1000, 140)
 * - Trails lightly into a waving tip at (1182, 186)
 *
 * Leaves nestle inside every wave concavity so they never clip top or bottom!
 */
const LEAF_PLACEMENTS: WatercolorLeafPlacement[] = [
  {
    category: CATEGORIES[0], // 技术库存 — laurel leaf rising gracefully out of Wave 1 Trough
    anchorX: 215,
    anchorY: 336,
    baseAngle: -14,
    dir: -1,
    scale: 0.96,
    swayIdx: 0,
    variant: 'laurel',
    washPrimary: ['#C3D5BE', '#9BB699', '#759678'],
    washEdgeRim: '#58785C',
    inkStroke: '#2D4631',
    previewPos: { left: '26%', top: '0%' },
    labelOffset: { x: -2, y: -120 },
  },
  {
    category: CATEGORIES[1], // 学不完的哲理 — ginkgo fan hanging softly beneath Wave 1 Crest
    anchorX: 486,
    anchorY: 170,
    baseAngle: 8,
    dir: 1,
    scale: 0.98,
    swayIdx: 1,
    variant: 'ginkgo',
    washPrimary: ['#ECE0B5', '#D9C585', '#BBA35C'],
    washEdgeRim: '#9C843D',
    inkStroke: '#52441E',
    previewPos: { left: '25%', top: '2%' },
    labelOffset: { x: 2, y: 112 },
  },
  {
    category: CATEGORIES[2], // 生活与诗 — magnolia leaf rising gracefully out of Wave 2 Trough
    anchorX: 752,
    anchorY: 298,
    baseAngle: -10,
    dir: -1,
    scale: 0.96,
    swayIdx: 2,
    variant: 'magnolia',
    washPrimary: ['#D1D5C6', '#DFC1B7', '#C99B90'],
    washEdgeRim: '#A47166',
    inkStroke: '#573B35',
    previewPos: { left: '25%', top: '2%' },
    labelOffset: { x: 2, y: -118 },
  },
  {
    category: CATEGORIES[3], // 全部文章 — eucalyptus leaf hanging gracefully beneath Wave 2 Crest
    anchorX: 1002,
    anchorY: 142,
    baseAngle: 14,
    dir: 1,
    scale: 0.96,
    swayIdx: 3,
    variant: 'eucalyptus',
    washPrimary: ['#C6D7CE', '#9CB7AA', '#749487'],
    washEdgeRim: '#517165',
    inkStroke: '#2B443B',
    previewPos: { left: '68%', top: '-8%' },
    labelOffset: { x: 4, y: 120 },
  },
];

function getLeafGeometry(variant: WatercolorLeafPlacement['variant'], dir: -1 | 1) {
  if (variant === 'ginkgo') {
    return {
      outline: `M 0,0
        C -3,${dir * 26} -8,${dir * 46} -28,${dir * 66}
        C -62,${dir * 96} -118,${dir * 124} -112,${dir * 160}
        C -104,${dir * 184} -66,${dir * 188} -34,${dir * 180}
        C -18,${dir * 176} -6,${dir * 166} 0,${dir * 150}
        C 6,${dir * 166} 18,${dir * 176} 34,${dir * 180}
        C 66,${dir * 188} 104,${dir * 184} 112,${dir * 160}
        C 118,${dir * 124} 62,${dir * 96} 28,${dir * 66}
        C 8,${dir * 46} 3,${dir * 26} 0,0 Z`,
      innerWash: `M 0,${dir * 44}
        C -36,${dir * 82} -88,${dir * 116} -82,${dir * 150}
        C -74,${dir * 170} -28,${dir * 166} 0,${dir * 140}
        C 28,${dir * 166} 74,${dir * 170} 82,${dir * 150}
        C 88,${dir * 116} 36,${dir * 82} 0,${dir * 44} Z`,
      veins: `M 0,${dir * 18} L 0,${dir * 148}
        M 0,${dir * 44} Q -34,${dir * 102} -74,${dir * 164}
        M 0,${dir * 44} Q 34,${dir * 102} 74,${dir * 164}
        M 0,${dir * 52} Q -56,${dir * 96} -98,${dir * 144}
        M 0,${dir * 52} Q 56,${dir * 96} 98,${dir * 144}
        M 0,${dir * 58} Q -18,${dir * 116} -36,${dir * 170}
        M 0,${dir * 58} Q 18,${dir * 116} 36,${dir * 170}`,
    };
  }

  if (variant === 'magnolia') {
    return {
      outline: `M 0,0
        C -10,${dir * 26} -76,${dir * 56} -82,${dir * 116}
        C -86,${dir * 164} -44,${dir * 204} 6,${dir * 234}
        C 46,${dir * 200} 88,${dir * 158} 82,${dir * 106}
        C 76,${dir * 52} 14,${dir * 22} 0,0 Z`,
      innerWash: `M 2,${dir * 32}
        C -42,${dir * 68} -58,${dir * 120} -42,${dir * 168}
        C -26,${dir * 198} 10,${dir * 214} 38,${dir * 182}
        C 64,${dir * 148} 60,${dir * 92} 22,${dir * 48} Z`,
      veins: `M 0,${dir * 10} Q 7,${dir * 114} 5,${dir * 218}
        M 3,${dir * 58} Q -32,${dir * 78} -60,${dir * 104}
        M 3,${dir * 58} Q 32,${dir * 76} 58,${dir * 98}
        M 6,${dir * 108} Q -38,${dir * 126} -66,${dir * 154}
        M 6,${dir * 108} Q 36,${dir * 124} 64,${dir * 148}
        M 6,${dir * 158} Q -24,${dir * 174} -40,${dir * 194}
        M 6,${dir * 158} Q 26,${dir * 172} 42,${dir * 190}`,
    };
  }

  if (variant === 'eucalyptus') {
    return {
      outline: `M 0,0
        C -14,${dir * 28} -78,${dir * 58} -78,${dir * 118}
        C -78,${dir * 168} -34,${dir * 206} 12,${dir * 238}
        C 52,${dir * 202} 86,${dir * 158} 80,${dir * 106}
        C 74,${dir * 52} 18,${dir * 22} 0,0 Z`,
      innerWash: `M 0,${dir * 34}
        C -44,${dir * 68} -54,${dir * 122} -36,${dir * 170}
        C -18,${dir * 198} 16,${dir * 214} 42,${dir * 182}
        C 64,${dir * 146} 58,${dir * 90} 20,${dir * 48} Z`,
      veins: `M 0,${dir * 10} Q -4,${dir * 116} 10,${dir * 222}
        M -1,${dir * 60} Q -34,${dir * 80} -60,${dir * 106}
        M -1,${dir * 60} Q 32,${dir * 78} 58,${dir * 100}
        M 1,${dir * 112} Q -36,${dir * 130} -62,${dir * 156}
        M 1,${dir * 112} Q 36,${dir * 128} 62,${dir * 150}
        M 5,${dir * 162} Q -22,${dir * 178} -36,${dir * 196}
        M 5,${dir * 162} Q 26,${dir * 176} 42,${dir * 194}`,
    };
  }

  return {
    outline: `M 0,0
      C -16,${dir * 28} -82,${dir * 60} -86,${dir * 120}
      C -88,${dir * 172} -42,${dir * 210} -4,${dir * 240}
      C 42,${dir * 204} 84,${dir * 162} 80,${dir * 108}
      C 76,${dir * 54} 18,${dir * 24} 0,0 Z`,
    innerWash: `M -2,${dir * 34}
      C -46,${dir * 70} -60,${dir * 124} -44,${dir * 174}
      C -28,${dir * 204} 6,${dir * 216} 36,${dir * 184}
      C 60,${dir * 148} 56,${dir * 92} 16,${dir * 50} Z`,
    veins: `M 0,${dir * 10} Q -6,${dir * 118} -4,${dir * 224}
      M -2,${dir * 62} Q -38,${dir * 82} -66,${dir * 108}
      M -2,${dir * 62} Q 34,${dir * 80} 60,${dir * 104}
      M -4,${dir * 114} Q -40,${dir * 132} -68,${dir * 158}
      M -4,${dir * 114} Q 36,${dir * 130} 62,${dir * 154}
      M -4,${dir * 164} Q -26,${dir * 180} -42,${dir * 198}
      M -4,${dir * 164} Q 24,${dir * 178} 40,${dir * 196}`,
  };
}

export const VineSection: React.FC = () => {
  const navigate = useNavigate();
  const { lang, t } = useLang();
  const stageRef = useRef<HTMLDivElement | null>(null);

  const [windTilt, setWindTilt] = useState<[number, number, number, number]>([0, 0, 0, 0]);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const normX = ((e.clientX - rect.left) / rect.width) * 1200;
    const normY = ((e.clientY - rect.top) / rect.height) * 440;

    const next = LEAF_PLACEMENTS.map((p) => {
      const dx = normX - p.anchorX;
      const dy = normY - p.anchorY;
      const dist = Math.hypot(dx, dy);
      const influence = Math.max(0, 1 - dist / 420);
      return Math.max(-7.5, Math.min(7.5, (dx / 120) * 5.8 * influence));
    }) as [number, number, number, number];
    setWindTilt(next);
  };

  const handleMouseLeave = () => {
    setWindTilt([0, 0, 0, 0]);
    setHoveredIdx(null);
  };

  const hoveredPlacement = hoveredIdx !== null ? LEAF_PLACEMENTS[hoveredIdx] : null;
  const hoveredPosts = hoveredPlacement ? getPostsByCategory(hoveredPlacement.category.slug) : [];
  const latestPost = hoveredPosts[0] || null;

  // Undulating wavy vine centerline: two graceful deep troughs + two airy crests
  const wavyVineCenter =
    'M 18,286 C 95,342 156,356 226,332 C 330,296 382,172 488,168 C 594,164 646,304 754,298 C 860,292 908,142 1008,140 C 1084,138 1134,196 1184,166';

  return (
    <section className="home-bottom-60" aria-label={t('波浪水彩藤蔓分类导航', 'Wavy Botanical Vine Navigation')}>
      <div
        ref={stageRef}
        className="vine-stage"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <svg className="vine-svg" viewBox="0 0 1200 440" preserveAspectRatio="xMidYMid meet">
          <defs>
            {/* Delicate Watercolor Pigment Bleed Filter for Leaf Blades */}
            <filter id="watercolor-wash" x="-14%" y="-14%" width="128%" height="128%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.032"
                numOctaves="4"
                seed="11"
                result="noise"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="noise"
                scale="7.5"
                xChannelSelector="R"
                yChannelSelector="G"
                result="displaced"
              />
              <feGaussianBlur in="displaced" stdDeviation="0.45" />
            </filter>

            <filter id="linen-cast-shadow" x="-25%" y="-25%" width="150%" height="150%">
              <feGaussianBlur stdDeviation="8" />
            </filter>

            {LEAF_PLACEMENTS.map((p) => (
              <linearGradient
                key={p.category.slug}
                id={`wc-grad-${p.category.slug}`}
                x1="12%"
                y1={p.dir === -1 ? '100%' : '0%'}
                x2="88%"
                y2={p.dir === -1 ? '0%' : '100%'}
              >
                <stop offset="0%" stopColor={p.washPrimary[0]} stopOpacity="0.72" />
                <stop offset="58%" stopColor={p.washPrimary[1]} stopOpacity="0.62" />
                <stop offset="100%" stopColor={p.washPrimary[2]} stopOpacity="0.76" />
              </linearGradient>
            ))}

            <linearGradient id="wavy-vine-grad" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#58694F" />
              <stop offset="35%" stopColor="#4F664B" />
              <stop offset="72%" stopColor="#657A5E" />
              <stop offset="100%" stopColor="#8CA081" stopOpacity="0.76" />
            </linearGradient>
          </defs>

          {/* Soft Cast Shadow of the Wavy Botanical Vine on Sunlit Linen */}
          <path
            d={wavyVineCenter}
            fill="none"
            stroke="rgba(68, 56, 38, 0.13)"
            strokeWidth="8.5"
            strokeLinecap="round"
            transform="translate(5, 14)"
            filter="url(#linen-cast-shadow)"
          />

          {/* Main Graceful Wavy Botanical Vine (naturally tapering from left stem to right tip) */}
          <path
            d="M 16,290 C 94,347 156,360 227,336 C 331,300 383,175 488,171 C 593,167 646,307 754,301 C 861,295 908,144 1008,142 C 1084,140 1134,198 1185,167
               C 1134,194 1084,136 1008,138 C 907,140 859,289 754,295 C 646,301 595,161 488,165 C 381,169 329,292 225,328 C 156,352 96,337 19,281 Z"
            fill="url(#wavy-vine-grad)"
            style={{ mixBlendMode: 'multiply' }}
          />

          {/* Fine sunlit highlight filament along upper edge of the wavy vine */}
          <path
            d={wavyVineCenter}
            fill="none"
            stroke="rgba(248, 243, 232, 0.52)"
            strokeWidth="1.1"
            strokeLinecap="round"
            transform="translate(0, -1.2)"
          />

          {/* Delicate Organic Curling Tendrils along the Wave Inflections */}
          <g fill="none" stroke="#5A6C52" strokeLinecap="round" opacity="0.62">
            <path d="M 96,332 C 80,360 98,376 112,364 C 122,356 112,344 104,352" strokeWidth="1.25" />
            <path d="M 358,246 C 340,220 356,198 372,210 C 382,218 372,230 364,222" strokeWidth="1.25" />
            <path d="M 628,236 C 648,214 666,226 656,242 C 648,252 636,244 644,234" strokeWidth="1.2" />
            <path d="M 884,218 C 866,194 880,174 896,184 C 904,190 896,202 888,196" strokeWidth="1.15" />
            <path d="M 1140,174 C 1158,194 1178,184 1172,168 C 1166,158 1154,162 1160,172" strokeWidth="1.1" />
          </g>

          {/* Small watercolor accent leaflets & buds */}
          <g style={{ mixBlendMode: 'multiply' }} opacity="0.66">
            <path d="M 82,324 C 66,308 54,316 62,330 C 72,332 78,328 82,324 Z" fill="#89A685" />
            <path d="M 354,250 C 370,264 382,256 376,244 C 366,242 360,246 354,250 Z" fill="#C6B16C" />
            <path d="M 624,238 C 608,252 618,266 632,256 C 632,246 628,242 624,238 Z" fill="#C4958A" />
            <path d="M 888,214 C 904,226 916,218 908,206 C 900,204 894,208 888,214 Z" fill="#829D8E" />
            <circle cx="1186" cy="164" r="3.4" fill="#829D8E" />
          </g>

          {/* 4 Elongated Hand-Painted Watercolor Botanical Leaves */}
          {LEAF_PLACEMENTS.map((p, idx) => {
            const geom = getLeafGeometry(p.variant, p.dir);
            const postCount = getPostsByCategory(p.category.slug).length;
            const isHovered = hoveredIdx === idx;
            const countStr = String(postCount).padStart(2, '0');

            return (
              <g
                key={p.category.slug}
                transform={`translate(${p.anchorX}, ${p.anchorY}) rotate(${p.baseAngle + windTilt[idx]}) scale(${p.scale})`}
                style={{ transition: 'transform 0.58s cubic-bezier(0.22, 1, 0.36, 1)' }}
              >
                <g className={`vine-leaf-sway-${p.swayIdx}`}>
                  <g
                    className="vine-leaf-hit"
                    role="button"
                    tabIndex={0}
                    aria-label={`${p.category.nameZh} / ${p.category.nameEn}`}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onMouseLeave={() => setHoveredIdx((cur) => (cur === idx ? null : cur))}
                    onFocus={() => setHoveredIdx(idx)}
                    onBlur={() => setHoveredIdx((cur) => (cur === idx ? null : cur))}
                    onClick={() => navigate(`/category/${p.category.slug}`)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        navigate(`/category/${p.category.slug}`);
                      }
                    }}
                  >
                    <g className="vine-leaf-inner">
                      {/* 1. Soft sunlit cast shadow onto woven linen */}
                      <path
                        d={geom.outline}
                        fill="rgba(64, 54, 38, 0.12)"
                        transform={`translate(${isHovered ? 12 : 7}, ${isHovered ? 18 : 12})`}
                        filter="url(#linen-cast-shadow)"
                      />

                      {/* Slender petiole connecting leaf to wavy vine */}
                      <path
                        d={`M 0,0 C 1,${p.dir * 10} 0,${p.dir * 20} 0,${p.dir * 28}`}
                        stroke={p.inkStroke}
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        fill="none"
                        opacity="0.72"
                      />

                      {/* 2. Translucent multi-wash watercolor blade soaking into woven linen */}
                      <g filter="url(#watercolor-wash)" style={{ mixBlendMode: 'multiply' }}>
                        <path d={geom.outline} fill={`url(#wc-grad-${p.category.slug})`} />
                        <path
                          d={geom.outline}
                          fill="none"
                          stroke={p.washEdgeRim}
                          strokeWidth="3.2"
                          opacity="0.24"
                        />
                        <path d={geom.innerWash} fill={p.washEdgeRim} opacity="0.14" />
                      </g>

                      {/* 3. Delicate Botanical Pen-and-Ink Linework */}
                      <path
                        d={geom.outline}
                        fill="none"
                        stroke={p.inkStroke}
                        strokeWidth="0.95"
                        opacity="0.34"
                        transform="translate(1.2, -0.8)"
                      />
                      <path
                        d={geom.veins}
                        fill="none"
                        stroke="#FAF6EE"
                        strokeWidth="1.05"
                        strokeLinecap="round"
                        opacity="0.56"
                      />

                      {/* 4. Crisp Calligraphic Ink Typography */}
                      <g
                        transform={`translate(${p.labelOffset.x}, ${p.labelOffset.y}) rotate(${-p.baseAngle * 0.78})`}
                      >
                        <text
                          textAnchor="middle"
                          y="-20"
                          fill={p.inkStroke}
                          opacity="0.78"
                          style={{
                            fontFamily: 'var(--font-serif)',
                            fontStyle: 'italic',
                            fontSize: '11.5px',
                            letterSpacing: '0.16em',
                          }}
                        >
                          No. {countStr}
                        </text>

                        <text
                          textAnchor="middle"
                          y="4"
                          fill="#1E281F"
                          style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize:
                              lang === 'zh'
                                ? p.category.nameZh.length >= 6
                                  ? '18.5px'
                                  : '22px'
                                : '17.5px',
                            fontWeight: 700,
                            letterSpacing: lang === 'zh' ? '0.05em' : '0.02em',
                            textShadow: '0 1px 10px rgba(250, 246, 238, 0.85)',
                          }}
                        >
                          {t(p.category.nameZh, p.category.nameEn)}
                        </text>

                        <line
                          x1="-18"
                          y1="14"
                          x2="18"
                          y2="14"
                          stroke={p.inkStroke}
                          strokeWidth="0.8"
                          opacity="0.52"
                        />

                        <text
                          textAnchor="middle"
                          y="28"
                          fill={p.inkStroke}
                          opacity="0.94"
                          style={{
                            fontFamily: 'var(--font-serif)',
                            fontStyle: 'italic',
                            fontSize: '12px',
                            letterSpacing: '0.04em',
                            textShadow: '0 1px 8px rgba(250, 246, 238, 0.75)',
                          }}
                        >
                          {lang === 'zh' ? p.category.nameEn : p.category.nameZh}
                        </text>
                      </g>
                    </g>
                  </g>
                </g>
              </g>
            );
          })}
        </svg>

        {/* Floating Poetic Hover Preview Card positioned in open linen clearings */}
        <div
          className={`leaf-preview-float ${hoveredPlacement ? 'visible' : ''}`}
          style={
            hoveredPlacement
              ? {
                  left: hoveredPlacement.previewPos.left,
                  top: hoveredPlacement.previewPos.top,
                }
              : { left: '25%', top: '2%' }
          }
          aria-hidden={!hoveredPlacement}
        >
          {hoveredPlacement && (
            <>
              <div className="leaf-preview-head" style={{ color: hoveredPlacement.category.accentDeep }}>
                <span>{t(hoveredPlacement.category.shapeLabelZh, hoveredPlacement.category.shapeLabelEn)}</span>
                <span>{t(`${hoveredPosts.length} 篇手札`, `${hoveredPosts.length} notes`)}</span>
              </div>

              <p className="leaf-preview-quote">
                {t(hoveredPlacement.category.subtitleZh, hoveredPlacement.category.subtitleEn)}
              </p>

              {latestPost && (
                <div className="leaf-preview-latest">
                  {latestPost.cover && (
                    <div className="leaf-preview-thumb">
                      <img src={assetUrl(latestPost.cover)} alt="" />
                    </div>
                  )}
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 10.5, color: 'var(--ink-muted)', marginBottom: 2 }}>
                      {t('最近收录', 'Latest')} · {formatPostDate(latestPost.date, lang)}
                    </div>
                    <div className="leaf-preview-post-title">
                      {lang === 'zh' ? latestPost.title : latestPost.titleEn}
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        <div className="vine-whisper">
          {t('微风拂叶 · 悬停预览专栏诗笺，轻点步入', 'Breeze through the vine · Hover a leaf to preview, click to enter')}
        </div>
      </div>

      {/* Compact Mobile Leaf Grid (<560px) */}
      <div className="vine-mobile-grid">
        {CATEGORIES.map((cat) => {
          const count = getPostsByCategory(cat.slug).length;
          return (
            <button
              key={cat.slug}
              type="button"
              className="vine-mobile-leaf"
              style={{
                borderLeft: `4px solid ${cat.accent}`,
              }}
              onClick={() => navigate(`/category/${cat.slug}`)}
            >
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 20, fontWeight: 700, color: cat.accentDeep }}>
                {t(cat.nameZh, cat.nameEn)}
              </div>
              <div style={{ fontSize: 12, color: 'var(--ink-muted)', marginTop: 4 }}>
                {t(`${count} 篇文章`, `${count} posts`)}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
