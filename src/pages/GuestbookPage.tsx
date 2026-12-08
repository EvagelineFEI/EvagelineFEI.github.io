import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  BookOpen,
  Feather,
  MessageCircle,
  Plus,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { TopBar } from '../components/TopBar';
import { PressedFlowerBackdrop } from '../components/PressedFlowerBackdrop';
import { BottleComposerModal } from '../components/BottleComposerModal';
import { CommentKind, GuestbookMessage } from '../data/comments';
import { formatCommentDate, getInitialMessages, loadAllMessages } from '../data/commentStore';
import { getPostBySlug } from '../data/posts';
import { useLang } from '../i18n/LanguageContext';

type FilterTab = 'all' | CommentKind;

const LEAF_TILTS = [-2.2, 1.8, -1.4, 2.4, -2.0, 1.5, -1.7, 2.1];

export const GuestbookPage: React.FC = () => {
  const { lang, t } = useLang();

  const [messages, setMessages] = useState<GuestbookMessage[]>(() => getInitialMessages());
  const [query, setQuery] = useState('');
  const [tab, setTab] = useState<FilterTab>('all');
  const [composerOpen, setComposerOpen] = useState(false);
  const [selectedMsg, setSelectedMsg] = useState<GuestbookMessage | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    loadAllMessages().then((list) => {
      if (active) setMessages(list);
    });
    return () => {
      active = false;
    };
  }, []);

  const counts = useMemo(() => {
    const article = messages.filter((m) => m.kind === 'article').length;
    const random = messages.filter((m) => m.kind === 'random').length;
    return { all: messages.length, article, random };
  }, [messages]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return messages.filter((m) => {
      if (tab !== 'all' && m.kind !== tab) return false;
      if (!q) return true;
      const linkedPost = m.postSlug ? getPostBySlug(m.postSlug) : undefined;
      const postTitle = linkedPost ? `${linkedPost.title} ${linkedPost.titleEn}`.toLowerCase() : '';
      const replyText = (m.replies || []).map((r) => `${r.author} ${r.content}`).join(' ').toLowerCase();
      return (
        m.content.toLowerCase().includes(q) ||
        m.author.toLowerCase().includes(q) ||
        postTitle.includes(q) ||
        replyText.includes(q)
      );
    });
  }, [messages, tab, query]);

  const handleNewSubmitted = (msg: GuestbookMessage, syncedToCloud: boolean) => {
    setMessages((prev) => [msg, ...prev.filter((m) => m.id !== msg.id)]);
    setToast(
      syncedToCloud
        ? t('漂流瓶已封缄并同步至云端叶云 ✨', 'Bottle sealed & synced to the cloud leaf wall ✨')
        : t('漂流瓶已折成叶笺，落入你的叶子云 ✨', 'Your note has been folded into the leaf cloud ✨')
    );
    window.setTimeout(() => setToast(null), 3200);
  };

  return (
    <div>
      <PressedFlowerBackdrop variant="mixed" />
      <TopBar backTo="/" backLabelZh="返回藤蔓首页" backLabelEn="Back to Vine Home" solid />

      <main className="guestbook-page">
        <header className="guestbook-hero">
          <div className="category-eyebrow" style={{ background: 'rgba(158, 98, 88, 0.12)', color: '#78443C' }}>
            <Feather size={14} />
            <span>{t('漂流瓶与叶笺 · 留言墙', 'Message in a Bottle · Leaf Wall')}</span>
          </div>
          <h1 className="category-title">{t('留 言 簿', 'Guestbook')}</h1>
          <p className="category-subtitle">
            {t(
              '这里珍藏着旧站迁移来的读者回音，也欢迎随时投递一只新的漂流瓶。',
              'Preserving echoes from past readers, and welcoming every new passing bottle.'
            )}
          </p>
        </header>

        {/* Search Bar + Category Filter Tabs + Write New Bottle Button */}
        <div className="guestbook-controls">
          <div className="linen-search-box" style={{ flex: '1 1 300px' }}>
            <Search size={17} color="var(--ink-muted)" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('搜索留言内容、署名或关联文章...', 'Search notes, authors, or articles...')}
              aria-label={t('搜索留言', 'Search guestbook')}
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

          <button
            type="button"
            className="guestbook-compose-btn"
            onClick={() => setComposerOpen(true)}
          >
            <Plus size={16} />
            <span>{t('新增留言 · 写一页信笺', 'Write a Bottle Note')}</span>
          </button>
        </div>

        {/* Category Filter Tabs: All / Article Notes / Random Bottles */}
        <div className="guestbook-tabs" role="tablist" aria-label={t('留言分类', 'Message Categories')}>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'all'}
            className={`category-tab ${tab === 'all' ? 'active' : ''}`}
            style={tab === 'all' ? { background: 'var(--forest-mid)' } : undefined}
            onClick={() => setTab('all')}
          >
            <span>{t('全部留言', 'All Notes')}</span>
            <span style={{ opacity: 0.78, fontSize: 11.5 }}>({counts.all})</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'article'}
            className={`category-tab ${tab === 'article' ? 'active' : ''}`}
            style={tab === 'article' ? { background: '#466D50' } : undefined}
            onClick={() => setTab('article')}
          >
            <BookOpen size={13} />
            <span>{t('文章留言', 'Article Comments')}</span>
            <span style={{ opacity: 0.78, fontSize: 11.5 }}>({counts.article})</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'random'}
            className={`category-tab ${tab === 'random' ? 'active' : ''}`}
            style={tab === 'random' ? { background: '#8E6B5E' } : undefined}
            onClick={() => setTab('random')}
          >
            <Sparkles size={13} />
            <span>{t('随机留言', 'Random Bottles')}</span>
            <span style={{ opacity: 0.78, fontSize: 11.5 }}>({counts.random})</span>
          </button>
        </div>

        {/* LEAF CLOUD WALL (各留言条组成的叶子云) */}
        <section className="leaf-cloud-stage" aria-label={t('留言叶子云', 'Guestbook Leaf Cloud')}>
          {/* Faint botanical branch silhouette woven behind the leaf cloud */}
          <svg className="leaf-cloud-bg-branch" viewBox="0 0 1100 420" fill="none" aria-hidden="true">
            <path
              d="M 40,290 C 240,180 420,330 620,200 C 800,90 950,250 1060,150"
              stroke="#687D62"
              strokeWidth="2.4"
              strokeDasharray="6 8"
              strokeLinecap="round"
              opacity="0.28"
            />
          </svg>

          {filtered.length === 0 ? (
            <div className="leaf-cloud-empty">
              <Feather size={26} color="var(--ink-muted)" />
              <p>{t('暂未找到匹配的叶笺，不如亲手写下第一片？', 'No matching leaves found — fold the first one?')}</p>
            </div>
          ) : (
            <div className="leaf-cloud-wrap">
              {filtered.map((msg, idx) => {
                const isArticle = msg.kind === 'article';
                const linkedPost = msg.postSlug ? getPostBySlug(msg.postSlug) : undefined;
                const tilt = LEAF_TILTS[idx % LEAF_TILTS.length];
                const isLong = msg.content.length > 70;
                const altShape = idx % 2 === 1;
                const replyCount = msg.replies?.length || 0;

                return (
                  <article
                    key={msg.id}
                    className={`leaf-slip-card ${isArticle ? 'leaf-slip--article' : 'leaf-slip--random'} ${
                      altShape ? 'leaf-slip--alt' : ''
                    } ${isLong ? 'leaf-slip--wide' : ''}`}
                    style={{ '--leaf-tilt': `${tilt}deg` } as React.CSSProperties}
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelectedMsg(msg)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedMsg(msg);
                      }
                    }}
                  >
                    {/* Subtle leaf vein watermark inside each slip */}
                    <svg className="leaf-slip-vein" viewBox="0 0 180 120" fill="none" aria-hidden="true">
                      <path
                        d="M12 108 C58 76, 110 46, 168 12"
                        stroke="currentColor"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                      />
                      <path
                        d="M52 80 Q68 58 88 48 M92 56 Q116 54 134 44 M74 68 Q72 44 82 28"
                        stroke="currentColor"
                        strokeWidth="0.85"
                        strokeLinecap="round"
                      />
                    </svg>

                    <div className="leaf-slip-top">
                      <span className="leaf-slip-badge">
                        {isArticle ? t('文章留言', 'Article') : t('随机留言', 'Bottle')}
                      </span>
                      <span className="leaf-slip-date">{formatCommentDate(msg.createdAt, lang)}</span>
                    </div>

                    <p className="leaf-slip-text">{msg.content}</p>

                    <div className="leaf-slip-bottom">
                      <span className="leaf-slip-author">— {msg.author}</span>
                      {replyCount > 0 && (
                        <span className="leaf-slip-replies">
                          <MessageCircle size={12} />
                          {t(`${replyCount} 条回复`, `${replyCount} repl${replyCount > 1 ? 'ies' : 'y'}`)}
                        </span>
                      )}
                    </div>

                    {/* Direct clickable link to the referenced article */}
                    {isArticle && linkedPost && (
                      <Link
                        to={`/post/${linkedPost.slug}`}
                        className="leaf-slip-post-link"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <BookOpen size={12} />
                        <span>{lang === 'zh' ? linkedPost.title : linkedPost.titleEn}</span>
                        <ArrowUpRight size={12} />
                      </Link>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>

      {/* Expanded Leaf Note Detail Modal (shows full comment & all replies) */}
      {selectedMsg && (
        <div
          className="bottle-modal-backdrop"
          onClick={() => setSelectedMsg(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="leaf-detail-modal linen-paper linen-stitched"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="bottle-close-btn"
              onClick={() => setSelectedMsg(null)}
              aria-label={t('关闭', 'Close')}
            >
              <X size={18} />
            </button>

            <div className="leaf-slip-top" style={{ marginBottom: 14 }}>
              <span className="leaf-slip-badge">
                {selectedMsg.kind === 'article' ? t('文章留言', 'Article Comment') : t('随机留言', 'Random Bottle')}
              </span>
              <span className="leaf-slip-date">{formatCommentDate(selectedMsg.createdAt, lang)}</span>
            </div>

            <p className="leaf-detail-content">{selectedMsg.content}</p>

            <div className="leaf-detail-author-row">
              <strong>— {selectedMsg.author}</strong>
              {selectedMsg.contact && <span className="leaf-detail-contact">{selectedMsg.contact}</span>}
            </div>

            {selectedMsg.kind === 'article' && selectedMsg.postSlug && (() => {
              const linked = getPostBySlug(selectedMsg.postSlug);
              if (!linked) return null;
              return (
                <Link
                  to={`/post/${linked.slug}`}
                  className="linen-pill-btn"
                  style={{ marginTop: 14 }}
                >
                  <BookOpen size={14} color="var(--forest-mid)" />
                  <span>
                    {t('前往对应文章：', 'Open Article: ')}
                    {lang === 'zh' ? linked.title : linked.titleEn}
                  </span>
                  <ArrowUpRight size={14} />
                </Link>
              );
            })()}

            {selectedMsg.replies && selectedMsg.replies.length > 0 && (
              <div className="leaf-detail-replies">
                <div className="leaf-detail-replies-title">{t('回音与回复', 'Replies')}</div>
                {selectedMsg.replies.map((r) => (
                  <div key={r.id} className="leaf-reply-item">
                    <div className="leaf-reply-head">
                      <strong>
                        {r.author}
                        {r.isOwner && (
                          <span className="owner-badge">{t('博主', 'Author')}</span>
                        )}
                      </strong>
                      <span>{formatCommentDate(r.createdAt, lang)}</span>
                    </div>
                    <p>{r.content}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Quill Pen & Message-in-a-Bottle Letter Modal */}
      <BottleComposerModal
        open={composerOpen}
        defaultKind={tab === 'article' ? 'article' : 'random'}
        onClose={() => setComposerOpen(false)}
        onSubmitted={handleNewSubmitted}
      />

      {toast && (
        <div className="fun-toast linen-paper" role="status">
          {toast}
        </div>
      )}
    </div>
  );
};
