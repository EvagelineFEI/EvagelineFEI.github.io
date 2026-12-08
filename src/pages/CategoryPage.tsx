import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Flower2, LayoutGrid, Search, X } from 'lucide-react';
import { TopBar } from '../components/TopBar';
import { PressedFlowerBackdrop } from '../components/PressedFlowerBackdrop';
import { BotanicalCluster } from '../components/BotanicalCluster';
import { ArticleListView } from '../components/ArticleListView';
import { CATEGORIES, getCategoryMeta } from '../data/categories';
import { getPostsByCategory } from '../data/posts';
import { useLang } from '../i18n/LanguageContext';

export const CategoryPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { t } = useLang();
  const category = getCategoryMeta(slug);

  const [query, setQuery] = useState('');
  const [viewMode, setViewMode] = useState<'cluster' | 'grid'>('cluster');

  const categoryPosts = useMemo(() => getPostsByCategory(category.slug), [category.slug]);

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return categoryPosts;
    return categoryPosts.filter(
      (post) =>
        post.title.toLowerCase().includes(q) ||
        post.titleEn.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.excerptEn.toLowerCase().includes(q) ||
        post.content.toLowerCase().includes(q)
    );
  }, [categoryPosts, query]);

  return (
    <div>
      <PressedFlowerBackdrop variant="subtle" />
      <TopBar backTo="/" backLabelZh="返回藤蔓首页" backLabelEn="Back to Vine" solid />

      <main className="category-page">
        <header className="category-hero">
          <div
            className="category-eyebrow"
            style={{ background: category.accentSoft, color: category.accentDeep }}
          >
            <Flower2 size={14} />
            <span>
              {t(category.shapeLabelZh, category.shapeLabelEn)} ·{' '}
              {t(`共 ${categoryPosts.length} 篇`, `${categoryPosts.length} Articles`)}
            </span>
          </div>
          <h1 className="category-title">{t(category.nameZh, category.nameEn)}</h1>
          <p className="category-subtitle">{t(category.subtitleZh, category.subtitleEn)}</p>

          {/* Quick switch between the 4 leaves */}
          <nav className="category-tabs" aria-label={t('切换分类', 'Switch category')}>
            {CATEGORIES.map((cat) => {
              const active = cat.slug === category.slug;
              return (
                <Link
                  key={cat.slug}
                  to={`/category/${cat.slug}`}
                  className={`category-tab ${active ? 'active' : ''}`}
                  style={active ? { background: cat.accent } : undefined}
                >
                  <span>{t(cat.nameZh, cat.nameEn)}</span>
                  <span style={{ opacity: 0.78, fontSize: 11.5 }}>
                    ({getPostsByCategory(cat.slug).length})
                  </span>
                </Link>
              );
            })}
          </nav>
        </header>

        {/* Search Bar + Botanical / Grid View Switcher */}
        <div className="search-toolbar">
          <div className="linen-search-box">
            <Search size={17} color="var(--ink-muted)" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t(
                `在「${category.nameZh}」中搜索标题或正文关键词...`,
                `Search articles in ${category.nameEn}...`
              )}
              aria-label={t('搜索文章', 'Search articles')}
            />
            {query && (
              <button
                type="button"
                className="search-clear-btn"
                onClick={() => setQuery('')}
                aria-label={t('清空搜索', 'Clear search')}
              >
                <X size={13} />
              </button>
            )}
          </div>

          <div className="view-mode-group" role="group" aria-label={t('切换视图', 'View mode')}>
            <button
              type="button"
              className={`view-mode-btn ${viewMode === 'cluster' ? 'active' : ''}`}
              onClick={() => setViewMode('cluster')}
            >
              <Flower2 size={15} />
              <span>{t('花叶视图', 'Botanical')}</span>
            </button>
            <button
              type="button"
              className={`view-mode-btn ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => setViewMode('grid')}
            >
              <LayoutGrid size={15} />
              <span>{t('列表视图', 'Grid')}</span>
            </button>
          </div>
        </div>

        {query.trim() && (
          <p
            style={{
              textAlign: 'center',
              fontSize: 13.5,
              color: 'var(--ink-muted)',
              marginTop: -12,
              marginBottom: 18,
            }}
          >
            {t(
              `找到 ${filteredPosts.length} 篇包含「${query.trim()}」的文章`,
              `Found ${filteredPosts.length} article(s) matching "${query.trim()}"`
            )}
          </p>
        )}

        {viewMode === 'cluster' ? (
          <BotanicalCluster posts={filteredPosts} category={category} />
        ) : (
          <ArticleListView posts={filteredPosts} category={category} />
        )}
      </main>
    </div>
  );
};
