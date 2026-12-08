import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, Expand, Minimize2, Sparkles } from 'lucide-react';
import { BlogPost, formatPostDate } from '../data/posts';
import { BotanicalShape, CategoryMeta } from '../data/categories';
import { assetUrl } from '../utils/assetUrl';
import { useLang } from '../i18n/LanguageContext';

interface BotanicalClusterProps {
  posts: BlogPost[];
  category: CategoryMeta;
}

interface CardTarget {
  gx: number; // gathered center x
  gy: number; // gathered center y
  gRot: number; // gathered rotation deg
  sx: number; // scattered center x
  sy: number; // scattered center y
  sRot: number; // scattered rotation deg
}

function computeFormation(
  shape: BotanicalShape,
  count: number,
  width: number,
  height: number
): CardTarget[] {
  const cx = width / 2;
  const cy = height / 2 + 8;
  const rxMax = Math.max(150, width / 2 - 128);
  const ryMax = Math.max(150, height / 2 - 122);

  if (count === 0) return [];
  if (count === 1) {
    return [{ gx: cx, gy: cy, gRot: -2, sx: cx, sy: cy, sRot: 0 }];
  }

  const targets: CardTarget[] = [];

  if (shape === 'leaf') {
    // Pinnate botanical leaf silhouette: apex + paired leaflets tapering along central midrib
    for (let i = 0; i < count; i++) {
      const t = count === 1 ? 0.5 : i / (count - 1); // 0 = top apex, 1 = bottom base
      // Leaf width profile: narrow at tip and stem, widest around t = 0.48
      const leafWidthFactor = Math.sin(Math.pow(t, 0.88) * Math.PI);
      const isApex = i === 0;
      const isBase = i === count - 1 && count > 4;
      const side = isApex || isBase ? 0 : i % 2 === 1 ? -1 : 1;

      const gSpanY = Math.min(ryMax * 0.72, 165);
      const sSpanY = Math.min(ryMax * 0.94, 220);

      const gSpanX = Math.min(rxMax * 0.42, 155);
      const sSpanX = Math.min(rxMax * 0.88, 330);

      const yNorm = (t - 0.5) * 2; // -1 to +1
      const gx = cx + side * (22 + leafWidthFactor * gSpanX);
      const gy = cy + yNorm * gSpanY;
      const gRot = side * (16 - t * 8);

      // When scattered, fan outward gracefully into a readable pinnate frond
      const sx = cx + side * (56 + Math.max(0.32, leafWidthFactor) * sSpanX);
      const sy = cy + yNorm * sSpanY + (side === 0 ? (isApex ? -14 : 14) : 0);
      const sRot = side * 5;

      targets.push({ gx, gy, gRot, sx, sy, sRot });
    }
    return targets;
  }

  if (shape === 'ginkgo') {
    // Ginkgo / Olive leaf fan radiating from a lower stem pivot
    const pivotY = cy + Math.min(ryMax * 0.95, 225);
    const gRadius = Math.min(ryMax * 0.92, 205);
    const sRadius = Math.min(Math.max(rxMax, ryMax) * 0.92, 265);
    const gSpread = Math.min(0.88, 0.28 * count); // radians half-angle
    const sSpread = Math.min(1.18, 0.42 * count);

    for (let i = 0; i < count; i++) {
      const frac = count === 1 ? 0 : (i / (count - 1)) * 2 - 1; // -1 .. 1
      const gAng = -Math.PI / 2 + frac * gSpread;
      const sAng = -Math.PI / 2 + frac * sSpread;

      const gx = cx + Math.cos(gAng) * gRadius * 1.15;
      const gy = pivotY + Math.sin(gAng) * gRadius * 0.95;
      const gRot = frac * 22;

      const sx = cx + Math.cos(sAng) * Math.min(rxMax * 0.95, sRadius * 1.45);
      const sy = pivotY + Math.sin(sAng) * Math.min(ryMax * 1.15, sRadius * 0.98) - (1 - Math.abs(frac)) * 24;
      const sRot = frac * 7;

      targets.push({ gx, gy, gRot, sx, sy, sRot });
    }
    return targets;
  }

  if (shape === 'flower') {
    // Blooming flower petal rosette arranged radially around a blossom heart
    const gR = Math.min(rxMax, ryMax) * (count <= 3 ? 0.38 : 0.46);
    const sRx = Math.min(rxMax * 0.82, 290);
    const sRy = Math.min(ryMax * 0.82, 195);

    for (let i = 0; i < count; i++) {
      const angle = -Math.PI / 2 + (i * Math.PI * 2) / count;
      const gx = cx + Math.cos(angle) * gR * 1.12;
      const gy = cy + Math.sin(angle) * gR * 0.92;
      const gRot = ((angle + Math.PI / 2) * 180) / Math.PI * 0.28;

      const sx = cx + Math.cos(angle) * sRx;
      const sy = cy + Math.sin(angle) * sRy;
      const sRot = Math.cos(angle) * 6;

      targets.push({ gx, gy, gRot, sx, sy, sRot });
    }
    return targets;
  }

  // 'bouquet': Double-ring layered botanical blossom for larger collections (All Writings = 12 posts)
  const innerCount = count <= 5 ? count : Math.min(4, Math.floor(count / 3));
  const outerCount = count - innerCount;

  for (let i = 0; i < count; i++) {
    if (i < innerCount) {
      const ang = -Math.PI / 4 + (i * Math.PI * 2) / innerCount;
      const gR = 54;
      const sRx = Math.min(rxMax * 0.42, 155);
      const sRy = Math.min(ryMax * 0.42, 102);

      targets.push({
        gx: cx + Math.cos(ang) * gR * 1.18,
        gy: cy + Math.sin(ang) * gR * 0.86,
        gRot: Math.cos(ang) * 14,
        sx: cx + Math.cos(ang) * sRx,
        sy: cy + Math.sin(ang) * sRy,
        sRot: Math.cos(ang) * 4,
      });
    } else {
      const j = i - innerCount;
      const ang = -Math.PI / 2 + (j * Math.PI * 2) / outerCount;
      const gRx = Math.min(rxMax * 0.42, 158);
      const gRy = Math.min(ryMax * 0.56, 134);
      const sRx = Math.min(rxMax * 0.94, 410);
      const sRy = Math.min(ryMax * 0.92, 228);

      targets.push({
        gx: cx + Math.cos(ang) * gRx,
        gy: cy + Math.sin(ang) * gRy,
        gRot: Math.cos(ang) * 20,
        sx: cx + Math.cos(ang) * sRx,
        sy: cy + Math.sin(ang) * sRy,
        sRot: Math.cos(ang) * 6,
      });
    }
  }
  return targets;
}

const ShapeWatermark: React.FC<{ shape: BotanicalShape; color: string }> = ({ shape, color }) => {
  if (shape === 'leaf') {
    return (
      <svg className="cluster-watermark-svg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <path
          d="M 400,56 C 530,120 620,250 585,405 C 555,515 455,548 400,560 C 345,548 245,515 215,405 C 180,250 270,120 400,56 Z"
          fill="none"
          stroke={color}
          strokeWidth="2.2"
          strokeDasharray="6 6"
        />
        <path d="M 400,66 L 400,575" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
        <path
          d="M 400,175 Q 320,205 260,245 M 400,175 Q 480,205 540,245 M 400,285 Q 305,315 235,365 M 400,285 Q 495,315 565,365 M 400,395 Q 325,425 270,465 M 400,395 Q 475,425 530,465"
          fill="none"
          stroke={color}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (shape === 'ginkgo') {
    return (
      <svg className="cluster-watermark-svg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <path
          d="M 400,545 C 392,450 370,385 205,295 C 145,260 155,140 265,108 C 332,88 378,124 400,164 C 422,124 468,88 535,108 C 645,140 655,260 595,295 C 430,385 408,450 400,545 Z"
          fill="none"
          stroke={color}
          strokeWidth="2.2"
          strokeDasharray="6 6"
        />
        <path
          d="M 400,545 L 400,360 M 400,385 L 250,180 M 400,385 L 330,150 M 400,385 L 470,150 M 400,385 L 550,180"
          fill="none"
          stroke={color}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // 'flower' or 'bouquet'
  return (
    <svg className="cluster-watermark-svg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <g transform="translate(400, 305)" fill="none" stroke={color}>
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-125"
            rx="68"
            ry="118"
            strokeWidth="1.8"
            strokeDasharray="6 6"
            transform={`rotate(${deg})`}
          />
        ))}
        <circle cx="0" cy="0" r="36" strokeWidth="2" />
        <circle cx="0" cy="0" r="14" strokeWidth="1.5" strokeDasharray="3 3" />
      </g>
    </svg>
  );
};

export const BotanicalCluster: React.FC<BotanicalClusterProps> = ({ posts, category }) => {
  const navigate = useNavigate();
  const { lang, t } = useLang();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [stageSize, setStageSize] = useState({ width: 1080, height: 660 });
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [pinnedScatter, setPinnedScatter] = useState(false);
  const [isMouseInside, setIsMouseInside] = useState(false);

  // Mutable animation refs for 60fps spring physics without React re-render overhead
  const pointerRef = useRef({ x: 540, y: 330, active: false });
  const hoveredIdxRef = useRef<number>(-1);
  const pinnedRef = useRef(false);
  pinnedRef.current = pinnedScatter;

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const update = () => {
      const r = el.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        setStageSize({ width: r.width, height: r.height });
      }
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const targets = useMemo(
    () => computeFormation(category.shape, posts.length, stageSize.width, stageSize.height),
    [category.shape, posts.length, stageSize.width, stageSize.height]
  );

  // Physics state per card
  const physRef = useRef<{ x: number; y: number; rot: number; scale: number }[]>([]);

  useEffect(() => {
    // Initialize or adapt physics positions smoothly when post list or targets change
    physRef.current = targets.map((tg, i) => {
      const prev = physRef.current[i];
      if (prev) return prev;
      return { x: tg.gx, y: tg.gy, rot: tg.gRot, scale: 0.94 };
    });
  }, [targets]);

  useEffect(() => {
    let rafId = 0;
    const cardW = stageSize.width < 780 ? 176 : 214;
    const cardH = 212;

    const tick = (now: number) => {
      const tSec = now * 0.001;
      const scattered = pointerRef.current.active || pinnedRef.current;
      const mx = pointerRef.current.x;
      const my = pointerRef.current.y;
      const hIdx = hoveredIdxRef.current;

      for (let i = 0; i < targets.length; i++) {
        const tg = targets[i];
        const st = physRef.current[i];
        const el = cardRefs.current[i];
        if (!tg || !st || !el) continue;

        const isHovered = i === hIdx;

        // Gentle organic idle breathing when gathered
        const breathX = scattered ? 0 : Math.sin(tSec * 1.15 + i * 1.3) * 3.5;
        const breathY = scattered ? 0 : Math.cos(tSec * 0.95 + i * 1.1) * 4.2;
        const breathRot = scattered ? 0 : Math.sin(tSec * 0.85 + i) * 1.4;

        let tx = (scattered ? tg.sx : tg.gx) + breathX;
        let ty = (scattered ? tg.sy : tg.gy) + breathY;
        let trot = (scattered ? tg.sRot : tg.gRot) + breathRot;
        let tscale = scattered ? 1 : 0.94;

        // Subtle cursor-proximity parting so cards gracefully open room around the pointer
        if (pointerRef.current.active && !isHovered) {
          const dx = tx - mx;
          const dy = ty - my;
          const dist = Math.hypot(dx, dy);
          const influenceRadius = 240;
          if (dist < influenceRadius && dist > 1) {
            const push = Math.pow(1 - dist / influenceRadius, 1.5) * 48;
            tx += (dx / dist) * push;
            ty += (dy / dist) * push;
          }
        }

        if (isHovered) {
          trot = 0;
          tscale = 1.09;
        }

        // Clamp comfortably inside stage bounds
        const padX = cardW / 2 + 16;
        const padY = cardH / 2 + 16;
        tx = Math.max(padX, Math.min(stageSize.width - padX, tx));
        ty = Math.max(padY, Math.min(stageSize.height - padY, ty));

        // Smooth exponential spring convergence
        const ease = isHovered ? 0.17 : 0.11;
        st.x += (tx - st.x) * ease;
        st.y += (ty - st.y) * ease;
        st.rot += (trot - st.rot) * ease;
        st.scale += (tscale - st.scale) * ease;

        const drawX = st.x - cardW / 2;
        const drawY = st.y - cardH / 2;
        el.style.transform = `translate3d(${drawX.toFixed(1)}px, ${drawY.toFixed(1)}px, 0) rotate(${st.rot.toFixed(2)}deg) scale(${st.scale.toFixed(3)})`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [targets, stageSize.width, stageSize.height]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = stageRef.current?.getBoundingClientRect();
    if (!r) return;
    pointerRef.current = {
      x: e.clientX - r.left,
      y: e.clientY - r.top,
      active: true,
    };
    if (!isMouseInside) setIsMouseInside(true);
  };

  const handleMouseLeave = () => {
    pointerRef.current.active = false;
    hoveredIdxRef.current = -1;
    setHoveredSlug(null);
    setIsMouseInside(false);
  };

  const isScattered = isMouseInside || pinnedScatter;

  return (
    <div
      ref={stageRef}
      className={`cluster-stage-wrap ${isScattered ? 'is-scattered' : ''}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <ShapeWatermark shape={category.shape} color={category.accent} />

      {/* Scatter / Gather manual toggle button (helpful on touch devices or pinned browsing) */}
      <div className="cluster-controls-overlay">
        <button
          type="button"
          className="linen-pill-btn"
          onClick={() => setPinnedScatter((v) => !v)}
          title={t('切换展开或聚合状态', 'Toggle bloom / gather state')}
        >
          {pinnedScatter ? <Minimize2 size={14} /> : <Expand size={14} />}
          <span>
            {pinnedScatter
              ? t('收拢花叶', 'Gather Cluster')
              : t('保持散开', 'Keep Bloomed')}
          </span>
        </button>
      </div>

      {posts.length === 0 ? (
        <div
          style={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--ink-muted)',
            gap: 8,
          }}
        >
          <Sparkles size={28} color={category.accent} />
          <p style={{ margin: 0, fontFamily: 'var(--font-serif)', fontSize: 20 }}>
            {t('没有找到匹配的文章卡片', 'No matching article cards found')}
          </p>
        </div>
      ) : (
        posts.map((post, idx) => {
          const isHovered = hoveredSlug === post.slug;
          const displayTitle = lang === 'zh' ? post.title : post.titleEn;
          const displayExcerpt = lang === 'zh' ? post.excerpt : post.excerptEn;

          return (
            <div
              key={post.slug}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className="cluster-card"
              style={{ zIndex: isHovered ? 60 : 10 + idx }}
              role="button"
              tabIndex={0}
              onMouseEnter={() => {
                hoveredIdxRef.current = idx;
                setHoveredSlug(post.slug);
              }}
              onMouseLeave={() => {
                if (hoveredIdxRef.current === idx) {
                  hoveredIdxRef.current = -1;
                  setHoveredSlug(null);
                }
              }}
              onClick={() => navigate(`/post/${post.slug}`, { state: { fromCategory: category.slug } })}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  navigate(`/post/${post.slug}`, { state: { fromCategory: category.slug } });
                }
              }}
            >
              <div className="cluster-card-thumb">
                {post.cover ? (
                  <img src={assetUrl(post.cover)} alt={displayTitle} loading="lazy" />
                ) : (
                  <div
                    className="cluster-card-fallback"
                    style={{
                      background: `linear-gradient(135deg, ${category.accentSoft}, rgba(235, 226, 210, 0.85))`,
                    }}
                  >
                    <svg width="56" height="56" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                      <path
                        d="M16 48 C18 26, 32 14, 50 14 C48 32, 36 46, 16 48 Z"
                        fill={category.accent}
                        opacity="0.32"
                      />
                      <path
                        d="M14 50 C24 40, 34 30, 48 16"
                        stroke={category.accent}
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        opacity="0.6"
                      />
                    </svg>
                  </div>
                )}
              </div>

              <div className="cluster-card-body">
                <div className="cluster-card-meta">
                  <span>{formatPostDate(post.date, lang)}</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                    <Clock size={11} />
                    {t(`${post.readingMinutes}分钟`, `${post.readingMinutes}m`)}
                  </span>
                </div>
                <h3 className="cluster-card-title">{displayTitle}</h3>
                {displayExcerpt && <p className="cluster-card-excerpt">{displayExcerpt}</p>}
              </div>
            </div>
          );
        })
      )}

      <div className="cluster-status-badge">
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            background: category.accent,
            display: 'inline-block',
          }}
        />
        <span>
          {t(
            `${category.shapeLabelZh} · 移动鼠标散开浏览，移出自动聚合`,
            `${category.shapeLabelEn} · Move cursor to bloom & scatter, leave to gather`
          )}
        </span>
      </div>
    </div>
  );
};
