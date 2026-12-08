import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock } from 'lucide-react';
import { BlogPost, formatPostDate } from '../data/posts';
import { CategoryMeta, getCategoryMeta } from '../data/categories';
import { assetUrl } from '../utils/assetUrl';
import { useLang } from '../i18n/LanguageContext';

interface ArticleListViewProps {
  posts: BlogPost[];
  category: CategoryMeta;
}

export const ArticleListView: React.FC<ArticleListViewProps> = ({ posts, category }) => {
  const { lang, t } = useLang();

  if (posts.length === 0) {
    return (
      <div
        className="linen-paper"
        style={{
          padding: '48px 24px',
          borderRadius: 'var(--radius-md)',
          textAlign: 'center',
          color: 'var(--ink-muted)',
        }}
      >
        {t('没有找到匹配的文章，试试换一个关键词吧。', 'No matching articles found. Try another keyword.')}
      </div>
    );
  }

  return (
    <div className="editorial-grid">
      {posts.map((post) => {
        const displayTitle = lang === 'zh' ? post.title : post.titleEn;
        const displayExcerpt = lang === 'zh' ? post.excerpt : post.excerptEn;
        const primaryCat = getCategoryMeta(post.categories[0] || category.slug);

        return (
          <Link
            key={post.slug}
            to={`/post/${post.slug}`}
            state={{ fromCategory: category.slug }}
            className="editorial-card linen-paper"
          >
            <div className="editorial-card-cover">
              {post.cover ? (
                <img src={assetUrl(post.cover)} alt={displayTitle} loading="lazy" />
              ) : (
                <div
                  className="cluster-card-fallback"
                  style={{
                    background: `linear-gradient(135deg, ${primaryCat.accentSoft}, rgba(235, 226, 210, 0.85))`,
                  }}
                >
                  <svg width="72" height="72" viewBox="0 0 64 64" fill="none" aria-hidden="true">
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
                      opacity="0.6"
                    />
                  </svg>
                </div>
              )}
            </div>

            <div className="editorial-card-body">
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {post.categories.map((catSlug) => {
                  const cm = getCategoryMeta(catSlug);
                  return (
                    <span
                      key={catSlug}
                      style={{
                        fontSize: 11.5,
                        fontWeight: 600,
                        padding: '3px 10px',
                        borderRadius: 999,
                        background: cm.accentSoft,
                        color: cm.accentDeep,
                      }}
                    >
                      {t(cm.nameZh, cm.nameEn)}
                    </span>
                  );
                })}
              </div>

              <h3 className="editorial-card-title">{displayTitle}</h3>
              <p className="editorial-card-excerpt">{displayExcerpt}</p>

              <div className="editorial-card-footer">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <Calendar size={13} />
                  {formatPostDate(post.date, lang)}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <Clock size={13} />
                  {t(`约 ${post.readingMinutes} 分钟`, `${post.readingMinutes} min read`)}
                </span>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
};
