import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUp,
  BookOpen,
  ChevronDown,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  User,
} from 'lucide-react';
import { PROFILE, SocialLink } from '../data/about';
import { CATEGORIES, CategoryMeta } from '../data/categories';
import { formatPostDate, getPostsByCategory } from '../data/posts';
import { assetUrl } from '../utils/assetUrl';
import { useLang } from '../i18n/LanguageContext';

export interface DesktopLayoutMetrics {
  containerLeft: number;
  containerWidth: number;
  sidebarLeft: number;
  sidebarTop: number;
  sidebarWidth: number;
  feedLeft: number;
  feedWidth: number;
  heroCenterX: number;
  morphDistance: number;
}

export function computeDesktopMetrics(w: number, h: number): DesktopLayoutMetrics {
  const sidebarWidth = 252;
  const gap = 34;
  // Reserve comfortable right margin for the enlarged 84px fun dock
  const rightDockReserve = w < 1480 ? 114 : 60;
  const availW = Math.max(820, w - rightDockReserve - 36);
  const containerWidth = Math.min(1120, availW);
  const containerLeft = Math.max(24, Math.round((w - rightDockReserve - containerWidth) / 2 + 12));
  const sidebarLeft = containerLeft;
  const sidebarTop = 70;
  const feedLeft = sidebarLeft + sidebarWidth + gap;
  const feedWidth = Math.max(520, containerWidth - sidebarWidth - gap);
  const heroCenterX = Math.round(w / 2 - (w < 1460 ? 22 : 0));
  const morphDistance = Math.round(Math.min(520, Math.max(380, h * 0.6)));

  return {
    containerLeft,
    containerWidth,
    sidebarLeft,
    sidebarTop,
    sidebarWidth,
    feedLeft,
    feedWidth,
    heroCenterX,
    morphDistance,
  };
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function easeOutCubic(t: number): number {
  const x = clamp01(t);
  return 1 - Math.pow(1 - x, 3);
}

function SocialIcon({ kind }: { kind: SocialLink['kind'] }) {
  switch (kind) {
    case 'github':
      return <Github size={15} />;
    case 'scholar':
      return <GraduationCap size={16} />;
    case 'openreview':
      return <BookOpen size={15} />;
    case 'linkedin':
      return <Linkedin size={15} />;
    case 'email':
      return <Mail size={15} />;
  }
}

const MiniLeafIcon: React.FC<{ color: string }> = ({ color }) => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
    <path d="M5 19 C6 10, 12 5, 20 4 C19 12, 14 18, 5 19 Z" fill={color} opacity="0.86" />
    <path d="M4 20 C9 15, 13 11, 18.5 5.5" stroke="#FAF6EE" strokeWidth="1.2" strokeLinecap="round" opacity="0.72" />
  </svg>
);

interface LeafSpec {
  category: CategoryMeta;
  /** Exact normalized anchor on the wavy vine viewBox (1200 x 440) */
  anchorX: number;
  anchorY: number;
  baseAngle: number;
  dir: -1 | 1;
  swayIdx: number;
  variant: 'laurel' | 'ginkgo' | 'magnolia' | 'eucalyptus';
  washPrimary: [string, string, string];
  washEdgeRim: string;
  inkStroke: string;
  previewPos: { left: string; top: string };
}

const LEAF_SPECS: LeafSpec[] = [
  {
    category: CATEGORIES[0], // 技术库存
    anchorX: 215,
    anchorY: 336,
    baseAngle: -14,
    dir: -1,
    swayIdx: 0,
    variant: 'laurel',
    washPrimary: ['#C3D5BE', '#9BB699', '#759678'],
    washEdgeRim: '#58785C',
    inkStroke: '#2D4631',
    previewPos: { left: '26%', top: '0%' },
  },
  {
    category: CATEGORIES[1], // 学不完的哲理
    anchorX: 486,
    anchorY: 170,
    baseAngle: 8,
    dir: 1,
    swayIdx: 1,
    variant: 'ginkgo',
    washPrimary: ['#ECE0B5', '#D9C585', '#BBA35C'],
    washEdgeRim: '#9C843D',
    inkStroke: '#52441E',
    previewPos: { left: '25%', top: '0%' },
  },
  {
    category: CATEGORIES[2], // 生活与诗
    anchorX: 752,
    anchorY: 298,
    baseAngle: -10,
    dir: -1,
    swayIdx: 2,
    variant: 'magnolia',
    washPrimary: ['#D1D5C6', '#DFC1B7', '#C99B90'],
    washEdgeRim: '#A47166',
    inkStroke: '#573B35',
    previewPos: { left: '25%', top: '0%' },
  },
  {
    category: CATEGORIES[3], // 论文-项目介绍
    anchorX: 1002,
    anchorY: 142,
    baseAngle: 14,
    dir: 1,
    swayIdx: 3,
    variant: 'eucalyptus',
    washPrimary: ['#C6D7CE', '#9CB7AA', '#749487'],
    washEdgeRim: '#517165',
    inkStroke: '#2B443B',
    previewPos: { left: '66%', top: '-6%' },
  },
];

/** Local-coordinate leaf paths centered around (0, 0) for standalone floating morph actors */
function getCenteredLeafGeom(variant: LeafSpec['variant'], dir: -1 | 1) {
  const cy = dir * 116; // shift so petiole is at (0, -cy) and blade center is near (0, 0)
  if (variant === 'ginkgo') {
    return {
      offsetY: -dir * 102,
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
        M 0,${dir * 52} Q 56,${dir * 96} 98,${dir * 144}`,
      labelY: dir * 112,
    };
  }
  if (variant === 'magnolia') {
    return {
      offsetY: -cy,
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
        M 6,${dir * 108} Q 36,${dir * 124} 64,${dir * 148}`,
      labelY: dir * 116,
    };
  }
  if (variant === 'eucalyptus') {
    return {
      offsetY: -cy,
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
        M 1,${dir * 112} Q 36,${dir * 128} 62,${dir * 150}`,
      labelY: dir * 118,
    };
  }
  return {
    offsetY: -cy,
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
      M -4,${dir * 114} Q 36,${dir * 130} 62,${dir * 154}`,
    labelY: dir * 118,
  };
}

interface HomeMorphStageProps {
  /** Continuous scroll morph progress: 0 = full hero, 1 = fully docked left sidebar column */
  progress: number;
  viewport: { w: number; h: number };
  metrics: DesktopLayoutMetrics;
  onScrollToFeed: () => void;
  onScrollToTop: () => void;
}

export const HomeMorphStage: React.FC<HomeMorphStageProps> = ({
  progress,
  viewport,
  metrics,
  onScrollToFeed,
  onScrollToTop,
}) => {
  const navigate = useNavigate();
  const { lang, t } = useLang();
  const [hoveredLeafIdx, setHoveredLeafIdx] = useState<number | null>(null);

  const p = clamp01(progress);
  const ease = easeOutCubic(p);

  const { w, h } = viewport;
  const { sidebarLeft, sidebarTop, sidebarWidth, heroCenterX } = metrics;

  // === 1. HERO & TARGET COORDINATES ===
  // Polaroid start -> Sidebar Avatar target
  const heroAvatarX = heroCenterX - 156;
  const heroAvatarY = Math.max(150, Math.min(208, h * 0.245));
  const targetAvatarX = sidebarLeft + sidebarWidth / 2;
  const targetAvatarY = sidebarTop + 76;

  const avatarX = lerp(heroAvatarX, targetAvatarX, ease);
  const avatarY = lerp(heroAvatarY, targetAvatarY, ease);
  const avatarScale = lerp(1, 0.56, ease);
  const avatarRotate = lerp(-2.4, 0, ease);
  const polaroidFrameFade = 1 - smoothstep(0.12, 0.65, p);
  const circleAvatarReveal = smoothstep(0.35, 0.82, p);

  // Vertical Calling Card start -> glides smoothly below the Polaroid & condenses cleanly into Sidebar Bio
  const heroCardX = heroCenterX + 106;
  const heroCardY = Math.max(182, Math.min(224, h * 0.262));
  const targetBioCenterX = sidebarLeft + sidebarWidth / 2;
  const targetBioCenterY = sidebarTop + 286;

  const cardX = lerp(heroCardX, targetBioCenterX, ease);
  const cardY = lerp(heroCardY, targetBioCenterY, ease);
  const cardScale = lerp(1, 0.78, ease);
  const cardOpacity = 1 - smoothstep(0.12, 0.46, p);
  const sidebarBioOpacity = smoothstep(0.42, 0.84, p);
  const sidebarPanelOpacity = smoothstep(0.5, 0.94, p);

  // Wavy Vine Box in Hero (matches viewBox 1200 x 440 preserving aspect ratio)
  const vineBoxW = Math.min(1140, w - 164);
  const vineBoxH = Math.min(395, Math.max(300, h * 0.455));
  const vineLeft = heroCenterX - vineBoxW / 2;
  const vineTop = Math.min(h - vineBoxH - 36, Math.max(372, h * 0.465));

  // Uniform SVG scale inside vineBox (xMidYMid meet)
  const svgScale = Math.min(vineBoxW / 1200, vineBoxH / 440);
  const svgOriginX = vineLeft + (vineBoxW - 1200 * svgScale) / 2;
  const svgOriginY = vineTop + (vineBoxH - 440 * svgScale) / 2;

  const vineFade = 1 - smoothstep(0.04, 0.48, p);
  const scrollCueOpacity = 1 - smoothstep(0.0, 0.22, p);

  // Sidebar menu row Y anchors (below avatar + bio + socials + dashed rule + Top + About rows)
  const menuTopY = sidebarTop + 332;
  const rowStep = 40;
  // Row 0 = Top Vine (menuTopY), Row 1 = About Me (menuTopY + 40), Rows 2..5 = 4 Categories
  const leafMenuStartY = menuTopY + rowStep * 2;
  const sidebarTotalHeight = leafMenuStartY + rowStep * 4 - sidebarTop + 18;

  // Compute each leaf's start anchor on the wavy vine & target anchor in the left sidebar column
  const leafActors = useMemo(() => {
    return LEAF_SPECS.map((spec, idx) => {
      const geom = getCenteredLeafGeom(spec.variant, spec.dir);
      const startAnchorX = svgOriginX + spec.anchorX * svgScale;
      const startAnchorY = svgOriginY + spec.anchorY * svgScale;
      // Target: miniature leaf icon slot in left sidebar menu
      const targetIconX = sidebarLeft + 34;
      const targetIconY = leafMenuStartY + idx * rowStep + 19;

      return { spec, geom, startAnchorX, startAnchorY, targetIconX, targetIconY };
    });
  }, [svgOriginX, svgOriginY, svgScale, sidebarLeft, leafMenuStartY]);

  const wavyVineCenter =
    'M 18,286 C 95,342 156,356 226,332 C 330,296 382,172 488,168 C 594,164 646,304 754,298 C 860,292 908,142 1008,140 C 1084,138 1134,196 1184,166';

  const hoveredSpec = p < 0.15 && hoveredLeafIdx !== null ? LEAF_SPECS[hoveredLeafIdx] : null;
  const hoveredPosts = hoveredSpec ? getPostsByCategory(hoveredSpec.category.slug) : [];
  const latestPost = hoveredPosts[0] || null;

  return (
    <div className="home-morph-stage" aria-label={t('首页动态导览区', 'Interactive Hero and Sidebar')}>
      {/* 1. LEFT SIDEBAR LINEN PANEL BACKDROP (smoothly materializes as hero elements land on the left) */}
      <div
        className="morph-sidebar-panel linen-paper"
        style={{
          left: sidebarLeft,
          top: sidebarTop,
          width: sidebarWidth,
          height: sidebarTotalHeight,
          opacity: sidebarPanelOpacity,
          transform: `translate3d(${lerp(-22, 0, sidebarPanelOpacity)}px, 0, 0)`,
          pointerEvents: sidebarPanelOpacity > 0.6 ? 'auto' : 'none',
        }}
      >
        {/* Docked Bio, Name, 5 Social Icons & Top/About quick links */}
        <div
          className="morph-sidebar-inner"
          style={{
            opacity: sidebarBioOpacity,
            transform: `translate3d(0, ${lerp(12, 0, sidebarBioOpacity)}px, 0)`,
          }}
        >
          <div style={{ height: 126 }} aria-hidden="true" />
          <h2 className="feed-sidebar-name">
            <Link to="/about">{lang === 'zh' ? PROFILE.nameZh : PROFILE.nameEn}</Link>
          </h2>
          <p className="feed-sidebar-bio">
            {t(
              `PhD Student, CSE@HKUST | ${PROFILE.taglineZh}`,
              `PhD Student, CSE@HKUST | ${PROFILE.taglineEn}`
            )}
          </p>

          <div className="feed-sidebar-socials">
            {PROFILE.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.kind === 'email' ? undefined : '_blank'}
                rel={s.kind === 'email' ? undefined : 'noopener noreferrer'}
                className="feed-social-btn"
                title={s.label}
                aria-label={s.label}
              >
                <SocialIcon kind={s.kind} />
              </a>
            ))}
          </div>

          <div className="feed-sidebar-rule" />

          <div className="morph-static-menu">
            <button type="button" className="feed-menu-item" onClick={onScrollToTop}>
              <ArrowUp size={15} color="var(--forest-mid)" />
              <span>{t('回到首页藤蔓', 'Back to Top Vine')}</span>
            </button>
            <Link to="/about" className="feed-menu-item">
              <User size={15} color="var(--forest-mid)" />
              <span>{t('关于我 · About Me', 'About Me')}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 2. MORPHING AVATAR ACTOR (Tilted Washi-Tape Polaroid -> Neat Round Sidebar Avatar) */}
      <div
        className="morph-avatar-actor"
        style={{
          left: avatarX,
          top: avatarY,
          transform: `translate(-50%, -50%) rotate(${avatarRotate}deg) scale(${avatarScale})`,
        }}
        role="button"
        tabIndex={0}
        onClick={() => navigate('/about')}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            navigate('/about');
          }
        }}
        title={t('查看个人介绍详情页', 'Open full profile')}
      >
        {/* Polaroid Paper Shell & Washi Tape (fades smoothly as it rounds into the sidebar circle) */}
        <div
          className="morph-polaroid-shell"
          style={{ opacity: polaroidFrameFade }}
          aria-hidden={polaroidFrameFade < 0.05}
        >
          <div className="washi-tape" />
          <div className="polaroid-caption">
            <span>{t('俞菲 · 清水湾', 'Yufei · HKUST')}</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M5 19 C7 11, 12 6, 19 5 C18 12, 13 17, 5 19 Z" fill="#5E7E63" opacity="0.72" />
              <path d="M4 20 L17 7" stroke="#3F5C45" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        {/* Circular Linen Rim (fades in cleanly as avatar docks into sidebar) */}
        <div
          className="morph-circle-rim"
          style={{ opacity: circleAvatarReveal }}
          aria-hidden="true"
        />

        {/* The Actual Portrait Image smoothly rounding from square to circle */}
        <div
          className="morph-avatar-photo"
          style={{
            borderRadius: `${lerp(2, 50, smoothstep(0.15, 0.78, p))}%`,
            transform: `translateY(${lerp(-11, 0, ease)}px)`,
          }}
        >
          <img src={assetUrl(PROFILE.avatar)} alt={PROFILE.nameEn} />
        </div>
      </div>

      {/* 3. MORPHING VERTICAL LETTERPRESS CALLING CARD (glides left & condenses into sidebar bio) */}
      <div
        className="morph-card-actor"
        style={{
          left: cardX,
          top: cardY,
          opacity: cardOpacity,
          transform: `translate(-50%, -50%) rotate(${lerp(0.9, 0, ease)}deg) scale(${cardScale})`,
          pointerEvents: cardOpacity > 0.15 ? 'auto' : 'none',
        }}
      >
        <div
          className="letterpress-card"
          style={{ transform: 'none' }}
          role="button"
          tabIndex={cardOpacity > 0.2 ? 0 : -1}
          onClick={() => navigate('/about')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              navigate('/about');
            }
          }}
          aria-label={t('翻开李俞菲个人介绍手札', 'Open Yufei Li full profile')}
        >
          <div className="seal-stamp" aria-hidden="true">
            菲
          </div>
          <p className="letterpress-eyebrow">
            {t('香港科技大学 · 计算机系博士生', 'HKUST · CSE PhD')}
          </p>
          <h1 className="letterpress-name">{lang === 'zh' ? PROFILE.nameZh : PROFILE.nameEn}</h1>
          <span className="letterpress-name-alt">{lang === 'zh' ? PROFILE.nameEn : PROFILE.nameZh}</span>
          <div className="letterpress-rule" aria-hidden="true" />
          <p className="letterpress-motto">“{t(PROFILE.taglineZh, PROFILE.taglineEn)}”</p>
          <p className="letterpress-focus">
            {PROFILE.researchTags.map((tag) => t(tag.zh, tag.en)).join(' · ')}
          </p>
          <div className="letterpress-footer">
            <div className="editorial-links" onClick={(e) => e.stopPropagation()}>
              {PROFILE.socials.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.kind === 'email' ? undefined : '_blank'}
                  rel={item.kind === 'email' ? undefined : 'noopener noreferrer'}
                  className="editorial-link"
                >
                  {item.label === 'Google Scholar' ? 'Scholar' : item.label}
                </a>
              ))}
            </div>
            <span className="letterpress-cta">
              <span>{t('翻开个人手札', 'Open Profile')}</span>
              <ArrowRight size={14} />
            </span>
          </div>
        </div>
      </div>

      {/* 4. WAVY VINE STEM LAYER (fades smoothly back as the 4 leaves lift off and fly to the left column) */}
      <div
        className="morph-vine-stem-layer"
        style={{
          left: vineLeft,
          top: vineTop,
          width: vineBoxW,
          height: vineBoxH,
          opacity: vineFade,
          transform: `translate3d(${lerp(0, -48, 1 - vineFade)}px, ${lerp(0, -16, 1 - vineFade)}px, 0)`,
        }}
        aria-hidden="true"
      >
        <svg className="vine-svg" viewBox="0 0 1200 440" preserveAspectRatio="xMidYMid meet">
          <defs>
            <filter id="morph-vine-shadow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="8" />
            </filter>
            <linearGradient id="morph-wavy-vine-grad" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#58694F" />
              <stop offset="35%" stopColor="#4F664B" />
              <stop offset="72%" stopColor="#657A5E" />
              <stop offset="100%" stopColor="#8CA081" stopOpacity="0.76" />
            </linearGradient>
          </defs>

          <path
            d={wavyVineCenter}
            fill="none"
            stroke="rgba(68, 56, 38, 0.13)"
            strokeWidth="8.5"
            strokeLinecap="round"
            transform="translate(5, 14)"
            filter="url(#morph-vine-shadow)"
          />
          <path
            d="M 16,290 C 94,347 156,360 227,336 C 331,300 383,175 488,171 C 593,167 646,307 754,301 C 861,295 908,144 1008,142 C 1084,140 1134,198 1185,167
               C 1134,194 1084,136 1008,138 C 907,140 859,289 754,295 C 646,301 595,161 488,165 C 381,169 329,292 225,328 C 156,352 96,337 19,281 Z"
            fill="url(#morph-wavy-vine-grad)"
            style={{ mixBlendMode: 'multiply' }}
          />
          <path
            d={wavyVineCenter}
            fill="none"
            stroke="rgba(248, 243, 232, 0.52)"
            strokeWidth="1.1"
            strokeLinecap="round"
            transform="translate(0, -1.2)"
          />
          <g fill="none" stroke="#5A6C52" strokeLinecap="round" opacity="0.62">
            <path d="M 96,332 C 80,360 98,376 112,364 C 122,356 112,344 104,352" strokeWidth="1.25" />
            <path d="M 358,246 C 340,220 356,198 372,210 C 382,218 372,230 364,222" strokeWidth="1.25" />
            <path d="M 628,236 C 648,214 666,226 656,242 C 648,252 636,244 644,234" strokeWidth="1.2" />
            <path d="M 884,218 C 866,194 880,174 896,184 C 904,190 896,202 888,196" strokeWidth="1.15" />
            <path d="M 1140,174 C 1158,194 1178,184 1172,168 C 1166,158 1154,162 1160,172" strokeWidth="1.1" />
          </g>
          <g style={{ mixBlendMode: 'multiply' }} opacity="0.66">
            <path d="M 82,324 C 66,308 54,316 62,330 C 72,332 78,328 82,324 Z" fill="#89A685" />
            <path d="M 354,250 C 370,264 382,256 376,244 C 366,242 360,246 354,250 Z" fill="#C6B16C" />
            <path d="M 624,238 C 608,252 618,266 632,256 C 632,246 628,242 624,238 Z" fill="#C4958A" />
            <path d="M 888,214 C 904,226 916,218 908,206 C 900,204 894,208 888,214 Z" fill="#829D8E" />
            <circle cx="1186" cy="164" r="3.4" fill="#829D8E" />
          </g>
        </svg>

        {/* Floating Poetic Hover Preview Card (active when near top of page) */}
        <div
          className={`leaf-preview-float ${hoveredSpec ? 'visible' : ''}`}
          style={
            hoveredSpec
              ? { left: hoveredSpec.previewPos.left, top: hoveredSpec.previewPos.top }
              : { left: '25%', top: '0%' }
          }
          aria-hidden={!hoveredSpec}
        >
          {hoveredSpec && (
            <>
              <div className="leaf-preview-head" style={{ color: hoveredSpec.category.accentDeep }}>
                <span>{t(hoveredSpec.category.shapeLabelZh, hoveredSpec.category.shapeLabelEn)}</span>
                <span>{t(`${hoveredPosts.length} 篇收录`, `${hoveredPosts.length} items`)}</span>
              </div>
              <p className="leaf-preview-quote">
                {t(hoveredSpec.category.subtitleZh, hoveredSpec.category.subtitleEn)}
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
      </div>

      {/* 5. THE 4 DYNAMICALLY FLYING & SHRINKING WATERCOLOR LEAVES -> MINI SIDEBAR LEAF ICONS */}
      {leafActors.map(({ spec, geom, startAnchorX, startAnchorY, targetIconX, targetIconY }, idx) => {
        // Staggered organic cascade so leaves glide gracefully one after another
        const staggerStart = idx * 0.055;
        const localP = clamp01((p - staggerStart) / (1 - staggerStart * 0.85));
        const le = easeOutCubic(localP);

        // Blade center at Hero (p = 0)
        const rad = (spec.baseAngle * Math.PI) / 180;
        const localCenterY = -geom.offsetY * svgScale * 0.96;
        const startCenterX = startAnchorX - Math.sin(rad) * localCenterY;
        const startCenterY = startAnchorY + Math.cos(rad) * localCenterY;

        // Curved flight trajectory into the exact left sidebar miniature leaf icon slot
        const arcLift = Math.sin(le * Math.PI) * (-22 - idx * 6);
        const curX = lerp(startCenterX, targetIconX, le);
        const curY = lerp(startCenterY, targetIconY, le) + arcLift;

        // Large watercolor leaf shrinks smoothly from hero size down to miniature leaf icon size
        const heroLeafScale = svgScale * 0.96;
        const currentLeafScale = lerp(heroLeafScale, 0.14, le);
        const currentRotate = lerp(spec.baseAngle, 42, le);
        const bigLeafOpacity = 1 - smoothstep(0.76, 0.98, localP);
        const labelOpacity = 1 - smoothstep(0.18, 0.56, localP);
        const dockedRowOpacity = smoothstep(0.68, 0.96, localP);

        const postCount = getPostsByCategory(spec.category.slug).length;
        const countStr = String(postCount).padStart(2, '0');
        const isHovered = hoveredLeafIdx === idx && p < 0.2;

        return (
          <React.Fragment key={spec.category.slug}>
            {/* Flying & Shrinking Watercolor Leaf Blade */}
            {bigLeafOpacity > 0.02 && (
              <div
                className="morph-leaf-actor"
                style={{
                  left: curX,
                  top: curY,
                  opacity: bigLeafOpacity,
                  transform: `translate(-50%, -50%) rotate(${currentRotate}deg) scale(${currentLeafScale})`,
                  pointerEvents: p < 0.45 ? 'auto' : 'none',
                }}
                role="button"
                tabIndex={p < 0.45 ? 0 : -1}
                aria-label={`${spec.category.nameZh} / ${spec.category.nameEn}`}
                onMouseEnter={() => setHoveredLeafIdx(idx)}
                onMouseLeave={() => setHoveredLeafIdx((cur) => (cur === idx ? null : cur))}
                onClick={() => navigate(`/category/${spec.category.slug}`)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    navigate(`/category/${spec.category.slug}`);
                  }
                }}
              >
                <div className={p < 0.12 ? `vine-leaf-sway-${spec.swayIdx}` : ''}>
                  <svg
                    width="240"
                    height="260"
                    viewBox="-120 -130 240 260"
                    style={{
                      overflow: 'visible',
                      display: 'block',
                      transform: isHovered ? 'scale(1.06) translateY(-5px)' : 'scale(1)',
                      transition: 'transform 0.38s cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                  >
                    <defs>
                      <filter id={`ml-wc-${spec.category.slug}`} x="-16%" y="-16%" width="132%" height="132%">
                        <feTurbulence type="fractalNoise" baseFrequency="0.032" numOctaves="4" seed={11 + idx} result="n" />
                        <feDisplacementMap in="SourceGraphic" in2="n" scale="7.2" xChannelSelector="R" yChannelSelector="G" result="d" />
                        <feGaussianBlur in="d" stdDeviation="0.45" />
                      </filter>
                      <filter id={`ml-sh-${spec.category.slug}`} x="-25%" y="-25%" width="150%" height="150%">
                        <feGaussianBlur stdDeviation="8" />
                      </filter>
                      <linearGradient
                        id={`ml-grad-${spec.category.slug}`}
                        x1="12%"
                        y1={spec.dir === -1 ? '100%' : '0%'}
                        x2="88%"
                        y2={spec.dir === -1 ? '0%' : '100%'}
                      >
                        <stop offset="0%" stopColor={spec.washPrimary[0]} stopOpacity="0.74" />
                        <stop offset="58%" stopColor={spec.washPrimary[1]} stopOpacity="0.64" />
                        <stop offset="100%" stopColor={spec.washPrimary[2]} stopOpacity="0.78" />
                      </linearGradient>
                    </defs>

                    <g transform={`translate(0, ${geom.offsetY})`}>
                      {/* Cast shadow on linen */}
                      <path
                        d={geom.outline}
                        fill="rgba(64, 54, 38, 0.12)"
                        transform={`translate(${isHovered ? 11 : 7}, ${isHovered ? 17 : 11})`}
                        filter={`url(#ml-sh-${spec.category.slug})`}
                      />
                      {/* Petiole */}
                      <path
                        d={`M 0,0 C 1,${spec.dir * 10} 0,${spec.dir * 20} 0,${spec.dir * 28}`}
                        stroke={spec.inkStroke}
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        fill="none"
                        opacity="0.72"
                      />
                      {/* Watercolor blade */}
                      <g filter={`url(#ml-wc-${spec.category.slug})`} style={{ mixBlendMode: 'multiply' }}>
                        <path d={geom.outline} fill={`url(#ml-grad-${spec.category.slug})`} />
                        <path d={geom.outline} fill="none" stroke={spec.washEdgeRim} strokeWidth="3.2" opacity="0.24" />
                        <path d={geom.innerWash} fill={spec.washEdgeRim} opacity="0.14" />
                      </g>
                      {/* Botanical ink outline & veins */}
                      <path
                        d={geom.outline}
                        fill="none"
                        stroke={spec.inkStroke}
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
                      {/* Calligraphic Title (fades gracefully mid-flight before shrinking to mini icon) */}
                      <g
                        opacity={labelOpacity}
                        transform={`translate(0, ${geom.labelY}) rotate(${-spec.baseAngle * 0.78})`}
                      >
                        <text
                          textAnchor="middle"
                          y="-20"
                          fill={spec.inkStroke}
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
                                ? spec.category.nameZh.length >= 6
                                  ? '18.5px'
                                  : '22px'
                                : '17.5px',
                            fontWeight: 700,
                            letterSpacing: lang === 'zh' ? '0.05em' : '0.02em',
                            textShadow: '0 1px 10px rgba(250, 246, 238, 0.85)',
                          }}
                        >
                          {t(spec.category.nameZh, spec.category.nameEn)}
                        </text>
                        <line
                          x1="-18"
                          y1="14"
                          x2="18"
                          y2="14"
                          stroke={spec.inkStroke}
                          strokeWidth="0.8"
                          opacity="0.52"
                        />
                        <text
                          textAnchor="middle"
                          y="28"
                          fill={spec.inkStroke}
                          opacity="0.94"
                          style={{
                            fontFamily: 'var(--font-serif)',
                            fontStyle: 'italic',
                            fontSize: '12px',
                            letterSpacing: '0.04em',
                            textShadow: '0 1px 8px rgba(250, 246, 238, 0.75)',
                          }}
                        >
                          {lang === 'zh' ? spec.category.nameEn : spec.category.nameZh}
                        </text>
                      </g>
                    </g>
                  </svg>
                </div>
              </div>
            )}

            {/* Landed Neat Left-Sidebar Category Menu Item (mini leaf icon + title + count) */}
            <Link
              to={`/category/${spec.category.slug}`}
              className="morph-sidebar-leaf-row feed-menu-item"
              style={{
                left: sidebarLeft + 16,
                top: leafMenuStartY + idx * rowStep,
                width: sidebarWidth - 32,
                opacity: dockedRowOpacity,
                transform: `translate3d(${lerp(-10, 0, dockedRowOpacity)}px, 0, 0)`,
                pointerEvents: dockedRowOpacity > 0.55 ? 'auto' : 'none',
              }}
            >
              <MiniLeafIcon color={spec.category.accent} />
              <span style={{ flex: 1 }}>{t(spec.category.nameZh, spec.category.nameEn)}</span>
              <span className="feed-menu-count">{postCount}</span>
            </Link>
          </React.Fragment>
        );
      })}

      {/* 6. GENTLE SCROLL-DOWN INVITATION AT BOTTOM OF FIRST SCREEN */}
      <div
        className="morph-scroll-cue-fixed"
        style={{
          opacity: scrollCueOpacity,
          transform: `translate(-50%, ${lerp(0, 14, 1 - scrollCueOpacity)}px)`,
          pointerEvents: scrollCueOpacity > 0.2 ? 'auto' : 'none',
        }}
      >
        <button type="button" className="hero-scroll-cue" onClick={onScrollToFeed}>
          <span>{t('上滑收拢至左侧栏 · 浏览按时间排列的全部文章', 'Scroll to dock left · Browse chronological posts')}</span>
          <ChevronDown size={15} className="hero-scroll-bounce" />
        </button>
      </div>
    </div>
  );
};
