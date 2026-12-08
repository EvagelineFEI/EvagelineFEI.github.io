import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { Calendar, Clock, FileText, Leaf } from 'lucide-react';
import { TopBar } from '../components/TopBar';
import { Lightbox } from '../components/Lightbox';
import { PressedFlowerBackdrop } from '../components/PressedFlowerBackdrop';
import { PostCommentsSection } from '../components/PostCommentsSection';
import { formatPostDate, getAllPosts, getPostBySlug } from '../data/posts';
import { CategorySlug, getCategoryMeta } from '../data/categories';
import { assetUrl } from '../utils/assetUrl';
import { renderArticleContent } from '../utils/markdown';
import { useLang } from '../i18n/LanguageContext';

export const PostPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const location = useLocation();
  const { lang, t } = useLang();
  const [zoomImg, setZoomImg] = useState<{ src: string; alt: string } | null>(null);
  const [activeId, setActiveId] = useState<string>('');

  const post = getPostBySlug(slug);
  const allPosts = getAllPosts();

  const fromCategory = (location.state as { fromCategory?: CategorySlug } | null)?.fromCategory;
  const backCatSlug: CategorySlug = fromCategory || post?.categories[0] || 'tech';
  const backCat = getCategoryMeta(backCatSlug);

  const rendered = useMemo(() => {
    if (!post) return { html: '', headings: [] };
    return renderArticleContent(post.content, post.slug);
  }, [post]);

  // Highlight active heading inside the enlarged sticky TOC while scrolling
  useEffect(() => {
    if (rendered.headings.length === 0) return;
    setActiveId(rendered.headings[0].id);
    const onScroll = () => {
      let current = rendered.headings[0].id;
      for (const h of rendered.headings) {
        const el = document.getElementById(h.id);
        if (el && el.getBoundingClientRect().top <= 130) {
          current = h.id;
        }
      }
      setActiveId(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [rendered.headings]);

  if (!post) {
    return (
      <div>
        <PressedFlowerBackdrop variant="mixed" />
        <TopBar backTo="/" solid />
        <div className="post-page-shell" style={{ textAlign: 'center', paddingTop: 80 }}>
          <div className="linen-paper" style={{ padding: 48, borderRadius: 'var(--radius-lg)' }}>
            <h1 style={{ fontFamily: 'var(--font-serif)', marginTop: 0 }}>
              {t('未找到这篇文章', 'Article Not Found')}
            </h1>
            <Link to="/" className="linen-pill-btn">
              {t('返回首页', 'Return Home')}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const primaryCat = getCategoryMeta(post.categories[0] || 'tech');
  const currentIdx = allPosts.findIndex((p) => p.slug === post.slug);
  const prevPost = currentIdx > 0 ? allPosts[currentIdx - 1] : null;
  const nextPost = currentIdx >= 0 && currentIdx < allPosts.length - 1 ? allPosts[currentIdx + 1] : null;
  const hasToc = rendered.headings.length >= 2;

  const displayTitle = lang === 'zh' ? post.title : post.titleEn;
  const altTitle =
    lang === 'zh'
      ? post.titleEn !== post.title
        ? post.titleEn
        : ''
      : post.title !== post.titleEn
      ? post.title
      : '';

  const handleProseClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.tagName === 'IMG') {
      const img = target as HTMLImageElement;
      setZoomImg({ src: img.src, alt: img.alt || '' });
    }
  };

  const scrollToHeading = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      setActiveId(id);
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      {/* Mixed-species pressed flowers (chamomile, blush cosmos, lavender, buttercup, pansy, fern) */}
      <PressedFlowerBackdrop variant="mixed" />

      <TopBar
        backTo={`/category/${backCat.slug}`}
        backLabelZh={`返回「${backCat.nameZh}」`}
        backLabelEn={`Back to ${backCat.nameEn}`}
        solid
      />

      <main className="post-page-shell">
        <div className={`post-layout ${hasToc ? '' : 'post-layout--no-toc'}`}>
          {/* Cover Card Article Format */}
          <article className="post-cover-card linen-paper">
            <div className="post-hero-media">
              {post.cover ? (
                <>
                  <img src={assetUrl(post.cover)} alt={displayTitle} />
                  <div className="post-hero-overlay" />
                </>
              ) : (
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: `radial-gradient(circle at 30% 30%, ${primaryCat.accentSoft}, rgba(232, 223, 206, 0.92))`,
                  }}
                >
                  <svg width="110" height="110" viewBox="0 0 120 120" fill="none" aria-hidden="true">
                    <path
                      d="M28 92 C32 48, 60 24, 96 24 C92 60, 68 88, 28 92 Z"
                      fill={primaryCat.accent}
                      opacity="0.3"
                    />
                    <path
                      d="M24 96 C44 76, 64 56, 92 28"
                      stroke={primaryCat.accent}
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      opacity="0.65"
                    />
                    <path
                      d="M48 72 C46 58, 52 48, 60 42 M64 56 C76 54, 82 48, 86 42"
                      stroke={primaryCat.accent}
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      opacity="0.55"
                    />
                  </svg>
                </div>
              )}
            </div>

            <header className="post-hero-header">
              <div className="post-cat-pills">
                {post.categories.map((cSlug) => {
                  const cm = getCategoryMeta(cSlug);
                  return (
                    <Link
                      key={cSlug}
                      to={`/category/${cSlug}`}
                      className="post-cat-pill"
                      style={{ background: cm.accentSoft, color: cm.accentDeep }}
                    >
                      {t(cm.nameZh, cm.nameEn)}
                    </Link>
                  );
                })}
              </div>

              <h1 className="post-main-title">{displayTitle}</h1>
              {altTitle && <p className="post-alt-title">{altTitle}</p>}

              <div className="post-meta-bar">
                <span className="post-meta-item">
                  <Calendar size={15} />
                  {formatPostDate(post.date, lang)}
                </span>
                <span className="post-meta-item">
                  <Clock size={15} />
                  {t(`预计阅读 ${post.readingMinutes} 分钟`, `${post.readingMinutes} min read`)}
                </span>
                <span className="post-meta-item">
                  <Leaf size={14} color={primaryCat.accent} />
                  {t('亚麻封面手札', 'Linen Cover Edition')}
                </span>
              </div>
            </header>

            <div className="post-body-wrap">
              <div
                className="linen-prose"
                onClick={handleProseClick}
                dangerouslySetInnerHTML={{ __html: rendered.html }}
              />
            </div>
          </article>

          {/* Sticky Table of Contents */}
          {hasToc && (
            <aside className="post-toc linen-paper" aria-label={t('文章目录', 'Table of Contents')}>
              <h2 className="post-toc-title" style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                <FileText size={19} color="var(--forest-mid)" />
                <span>{t('文章目录', 'Contents')}</span>
              </h2>
              <ul className="post-toc-list">
                {rendered.headings.map((h) => (
                  <li key={h.id}>
                    <a
                      href={`#${h.id}`}
                      className={`post-toc-link lvl-${h.level} ${activeId === h.id ? 'is-active' : ''}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToHeading(h.id);
                      }}
                    >
                      {h.text}
                    </a>
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </div>

        {/* Article Comments Section (historical Halo comments + new Quill & Bottle notes) */}
        <PostCommentsSection postSlug={post.slug} />

        {/* Previous / Next Post Navigation */}
        {(prevPost || nextPost) && (
          <nav className="post-nav-footer" aria-label={t('上下篇导航', 'Adjacent Articles')}>
            {prevPost ? (
              <Link to={`/post/${prevPost.slug}`} className="post-nav-card linen-paper">
                <div className="post-nav-label">← {t('较新一篇', 'Newer Article')}</div>
                <div className="post-nav-title">{lang === 'zh' ? prevPost.title : prevPost.titleEn}</div>
              </Link>
            ) : (
              <div />
            )}

            {nextPost ? (
              <Link
                to={`/post/${nextPost.slug}`}
                className="post-nav-card linen-paper"
                style={{ textAlign: 'right' }}
              >
                <div className="post-nav-label">{t('较早一篇', 'Older Article')} →</div>
                <div className="post-nav-title">{lang === 'zh' ? nextPost.title : nextPost.titleEn}</div>
              </Link>
            ) : (
              <div />
            )}
          </nav>
        )}
      </main>

      <Lightbox src={zoomImg?.src || null} alt={zoomImg?.alt} onClose={() => setZoomImg(null)} />
    </div>
  );
};
