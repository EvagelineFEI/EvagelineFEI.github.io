import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUp,
  BookOpen,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  User,
} from 'lucide-react';
import { PROFILE, SocialLink } from '../data/about';
import { CATEGORIES, getCategoryMeta } from '../data/categories';
import { formatPostDate, getAllPosts, getPostsByCategory } from '../data/posts';
import { assetUrl } from '../utils/assetUrl';
import { useLang } from '../i18n/LanguageContext';
import { DesktopLayoutMetrics } from './HomeMorphStage';

const PAGE_SIZE = 5;

function SocialIcon({ kind }: { kind: SocialLink['kind'] }) {
  switch (kind) {
    case 'github':
      return <Github size={16} />;
    case 'scholar':
      return <GraduationCap size={17} />;
    case 'openreview':
      return <BookOpen size={16} />;
    case 'linkedin':
      return <Linkedin size={16} />;
    case 'email':
      return <Mail size={16} />;
  }
}

const MiniLeafIcon: React.FC<{ color: string }> = ({ color }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
    <path d="M5 19 C6 10, 12 5, 20 4 C19 12, 14 18, 5 19 Z" fill={color} opacity="0.82" />
    <path d="M4 20 C9 15, 13 11, 18.5 5.5" stroke="#FAF6EE" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
  </svg>
);

interface HomeFeedSectionProps {
  isDesktopMorph: boolean;
  metrics: DesktopLayoutMetrics;
  onBackToTop: () => void;
}

export const HomeFeedSection: React.FC<HomeFeedSectionProps> = ({
  isDesktopMorph,
  metrics,
  onBackToTop,
}) => {
  const { lang, t } = useLang();
  const feedTopRef = useRef<HTMLDivElement | null>(null);
  const [page, setPage] = useState(1);

  const allPosts = useMemo(() => getAllPosts(), []);
  const totalPages = Math.max(1, Math.ceil(allPosts.length / PAGE_SIZE));

  const pagePosts = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return allPosts.slice(start, start + PAGE_SIZE);
  }, [allPosts, page]);

  const goToPage = (nextPage: number) => {
    const clamped = Math.max(1, Math.min(totalPages, nextPage));
    setPage(clamped);
    feedTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="chronological-feed"
      ref={feedTopRef}
      className={`home-feed-section ${isDesktopMorph ? 'home-feed-section--desktop-morph' : ''}`}
      style={
        isDesktopMorph
          ? {
              marginLeft: metrics.feedLeft,
              width: metrics.feedWidth,
              maxWidth: 'none',
              paddingLeft: 0,
              paddingRight: 0,
            }
          : undefined
      }
      aria-label={t('按时间排列的文章列表', 'Chronological Article Feed')}
    >
      <div className="home-feed-divider" aria-hidden="true">
        <span className="home-feed-divider-line" />
        <span className="home-feed-divider-label">
          {t('时间手札 · 由新至旧', 'Chronological Archive · Newest First')}
        </span>
        <span className="home-feed-divider-line" />
      </div>

      {/* Mobile / Narrow Tablet Compact Sidebar Fallback */}
      {!isDesktopMorph && (
        <aside className="feed-mobile-sidebar">
          <div className="feed-sidebar-card linen-paper" style={{ marginBottom: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 14 }}>
              <Link to="/about" className="feed-sidebar-avatar" style={{ margin: 0, width: 72, height: 72 }}>
                <img src={assetUrl(PROFILE.avatar)} alt={PROFILE.nameEn} />
              </Link>
              <div>
                <h2 className="feed-sidebar-name" style={{ fontSize: 20, marginBottom: 4 }}>
                  <Link to="/about">{lang === 'zh' ? PROFILE.nameZh : PROFILE.nameEn}</Link>
                </h2>
                <p className="feed-sidebar-bio" style={{ margin: 0 }}>
                  {t('HKUST · CSE 博士生', 'PhD Student, CSE@HKUST')}
                </p>
              </div>
            </div>
            <div className="feed-sidebar-socials" style={{ marginBottom: 12 }}>
              {PROFILE.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.kind === 'email' ? undefined : '_blank'}
                  rel={s.kind === 'email' ? undefined : 'noopener noreferrer'}
                  className="feed-social-btn"
                  title={s.label}
                >
                  <SocialIcon kind={s.kind} />
                </a>
              ))}
            </div>
            <div className="feed-sidebar-menu" style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
              <button type="button" className="linen-pill-btn" onClick={onBackToTop}>
                <ArrowUp size={13} />
                <span>{t('回到顶部', 'Top')}</span>
              </button>
              <Link to="/about" className="linen-pill-btn">
                <User size={13} />
                <span>{t('关于我', 'About')}</span>
              </Link>
              {CATEGORIES.map((cat) => (
                <Link key={cat.slug} to={`/category/${cat.slug}`} className="linen-pill-btn">
                  <MiniLeafIcon color={cat.accent} />
                  <span>{t(cat.nameZh, cat.nameEn)}</span>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      )}

      {/* Chronological Article Cards + Pagination */}
      <div className="feed-main-column">
        <div className="feed-stream-list">
          {pagePosts.map((post) => {
            const displayTitle = lang === 'zh' ? post.title : post.titleEn;
            const displayExcerpt = lang === 'zh' ? post.excerpt : post.excerptEn;
            const primaryCat = getCategoryMeta(post.categories[0]);

            return (
              <Link key={post.slug} to={`/post/${post.slug}`} className="feed-article-card linen-paper">
                <div className="feed-article-cover">
                  {post.cover ? (
                    <img src={assetUrl(post.cover)} alt={displayTitle} loading="lazy" />
                  ) : (
                    <div
                      className="cluster-card-fallback"
                      style={{
                        background: `linear-gradient(135deg, ${primaryCat.accentSoft}, rgba(235, 226, 210, 0.85))`,
                      }}
                    >
                      <svg width="68" height="68" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                        <path
                          d="M16 48 C18 26, 32 14, 50 14 C48 32, 36 46, 16 48 Z"
                          fill={primaryCat.accent}
                          opacity="0.34"
                        />
                        <path
                          d="M14 50 C24 40, 34 30, 48 16"
                          stroke={primaryCat.accent}
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          opacity="0.62"
                        />
                      </svg>
                    </div>
                  )}
                </div>

                <div className="feed-article-body">
                  <div className="feed-article-cats">
                    {post.categories.map((catSlug) => {
                      const cm = getCategoryMeta(catSlug);
                      return (
                        <span
                          key={catSlug}
                          className="feed-cat-chip"
                          style={{ background: cm.accentSoft, color: cm.accentDeep }}
                        >
                          {t(cm.nameZh, cm.nameEn)}
                        </span>
                      );
                    })}
                  </div>

                  <h3 className="feed-article-title">{displayTitle}</h3>
                  <p className="feed-article-excerpt">{displayExcerpt}</p>

                  <div className="feed-article-meta">
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      <Calendar size={13.5} />
                      {formatPostDate(post.date, lang)}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      <Clock size={13.5} />
                      {t(`预计阅读 ${post.readingMinutes} 分钟`, `${post.readingMinutes} min read`)}
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Bottom Pagination Bar */}
        <nav className="feed-pagination" aria-label={t('文章分页', 'Pagination')}>
          <button
            type="button"
            className="linen-pill-btn feed-page-btn"
            disabled={page <= 1}
            onClick={() => goToPage(page - 1)}
          >
            <ChevronLeft size={15} />
            <span>{t('上一页', 'Prev')}</span>
          </button>

          <div className="feed-page-numbers">
            {Array.from({ length: totalPages }).map((_, idx) => {
              const pNum = idx + 1;
              return (
                <button
                  key={pNum}
                  type="button"
                  className={`feed-page-num ${pNum === page ? 'active' : ''}`}
                  onClick={() => goToPage(pNum)}
                  aria-current={pNum === page ? 'page' : undefined}
                >
                  {pNum}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className="linen-pill-btn feed-page-btn"
            disabled={page >= totalPages}
            onClick={() => goToPage(page + 1)}
          >
            <span>{t('下一页', 'Next')}</span>
            <ChevronRight size={15} />
          </button>
        </nav>
      </div>
    </section>
  );
};
