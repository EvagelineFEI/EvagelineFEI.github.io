import React, { useEffect, useState } from 'react';
import { Feather, Send, X } from 'lucide-react';
import { CommentKind, GuestbookMessage } from '../data/comments';
import { addGuestbookMessage, isCloudSyncEnabled } from '../data/commentStore';
import { getAllPosts } from '../data/posts';
import { useLang } from '../i18n/LanguageContext';

interface BottleComposerModalProps {
  open: boolean;
  defaultKind?: CommentKind;
  defaultPostSlug?: string;
  lockPost?: boolean;
  onClose: () => void;
  onSubmitted: (msg: GuestbookMessage, syncedToCloud: boolean) => void;
}

/** Hand-drawn Quill Pen & Glass Message-in-a-Bottle Illustration (鹅毛笔与漂流瓶信笺插画) */
const QuillBottleArt: React.FC = () => (
  <svg width="152" height="72" viewBox="0 0 180 84" fill="none" aria-hidden="true">
    {/* Soft ink water ripples beneath the floating bottle */}
    <path
      d="M16 68 Q48 62 78 68 T144 67"
      stroke="#7E9785"
      strokeWidth="1.2"
      strokeLinecap="round"
      opacity="0.45"
    />
    <path
      d="M32 75 Q66 71 98 75 T156 74"
      stroke="#96A89B"
      strokeWidth="1"
      strokeLinecap="round"
      opacity="0.35"
    />

    {/* Tilted Glass Message-in-a-Bottle (漂流瓶) */}
    <g transform="translate(56, 42) rotate(-18)">
      {/* Cork stopper */}
      <rect x="-38" y="-7" width="11" height="14" rx="2" fill="#C4A472" stroke="#7A5E35" strokeWidth="1.2" />
      {/* Bottle neck & translucent sea-glass body */}
      <path
        d="M-27,-6 L-14,-6 C-8,-6 -4,-15 6,-16 L36,-16 C44,-16 48,-10 48,0 C48,10 44,16 36,16 L6,16 C-4,15 -8,6 -14,6 L-27,6 Z"
        fill="rgba(202, 222, 212, 0.56)"
        stroke="#4D6E5B"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Rolled cream parchment scroll inside the bottle */}
      <rect
        x="1"
        y="-7"
        width="34"
        height="14"
        rx="4"
        fill="#FBF5E6"
        stroke="#A48D64"
        strokeWidth="1.15"
      />
      {/* Tiny terracotta ribbon tied around the scroll */}
      <line x1="18" y1="-7.5" x2="18" y2="7.5" stroke="#B66A5E" strokeWidth="2.1" />
      <path d="M18,0 C22,-4 25,-3 24,0 M18,0 C22,4 25,3 24,0" stroke="#B66A5E" strokeWidth="1.1" fill="none" />
      {/* Glass specular highlight */}
      <path d="M4,-11 L34,-11" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" opacity="0.65" />
    </g>

    {/* Feathered Quill Pen (鹅毛笔) resting diagonally across the right */}
    <g transform="translate(128, 36) rotate(12)">
      <path
        d="M36,-26 C18,-22 -2,-6 -14,18 C2,14 22,2 36,-26 Z"
        fill="rgba(210, 189, 134, 0.72)"
        stroke="#6B5524"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      {/* Feather barbs */}
      <path
        d="M22,-15 L14,-8 M14,-7 L6,1 M28,-20 L21,-14"
        stroke="#8C7338"
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.65"
      />
      {/* Quill rachis & nib */}
      <path d="M33,-22 L-22,28" stroke="#534018" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M-22,28 L-26,32" stroke="#2C352C" strokeWidth="1.9" strokeLinecap="round" />
    </g>

    {/* Tiny floating pressed flower sparkle */}
    <circle cx="118" cy="14" r="2.2" fill="#B5A4D1" opacity="0.7" />
    <circle cx="28" cy="24" r="1.8" fill="#D5B662" opacity="0.72" />
  </svg>
);

export const BottleComposerModal: React.FC<BottleComposerModalProps> = ({
  open,
  defaultKind = 'random',
  defaultPostSlug,
  lockPost = false,
  onClose,
  onSubmitted,
}) => {
  const { lang, t } = useLang();
  const posts = getAllPosts();

  const [kind, setKind] = useState<CommentKind>(defaultKind);
  const [postSlug, setPostSlug] = useState<string>(defaultPostSlug || posts[0]?.slug || '');
  const [content, setContent] = useState('');
  const [author, setAuthor] = useState('');
  const [contact, setContact] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (open) {
      setKind(defaultKind);
      if (defaultPostSlug) setPostSlug(defaultPostSlug);
    }
  }, [open, defaultKind, defaultPostSlug]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() || submitting) return;
    setSubmitting(true);
    try {
      const { message, syncedToCloud } = await addGuestbookMessage({
        kind,
        postSlug: kind === 'article' ? postSlug : undefined,
        author,
        contact,
        content,
      });
      setContent('');
      setAuthor('');
      setContact('');
      onSubmitted(message, syncedToCloud);
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bottle-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div
        className="bottle-letter-sheet linen-paper linen-stitched"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="bottle-close-btn"
          onClick={onClose}
          aria-label={t('关闭信笺', 'Close letter')}
        >
          <X size={18} />
        </button>

        {/* Header with Quill Pen & Message-in-a-Bottle Artwork */}
        <div className="bottle-letter-header">
          <QuillBottleArt />
          <div>
            <h2 className="bottle-letter-title">
              {t('折一页叶笺 · 投递漂流瓶', 'Fold a Leaf Note · Cast a Bottle')}
            </h2>
            <p className="bottle-letter-sub">
              {t(
                '写下你想说的话，署名与联系方式均可留空。',
                'Write whatever comes to mind — name and contact are completely optional.'
              )}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="bottle-form">
          {/* Kind Selector: Random Bottle vs Article Comment */}
          {!lockPost && (
            <div className="bottle-kind-row">
              <button
                type="button"
                className={`bottle-kind-pill ${kind === 'random' ? 'active' : ''}`}
                onClick={() => setKind('random')}
              >
                <Feather size={14} />
                <span>{t('随机留言', 'Random Note')}</span>
              </button>
              <button
                type="button"
                className={`bottle-kind-pill ${kind === 'article' ? 'active' : ''}`}
                onClick={() => setKind('article')}
              >
                <span>{t('文章留言（关联文章）', 'Article Comment')}</span>
              </button>
            </div>
          )}

          {kind === 'article' && (
            <div className="bottle-field">
              <label className="bottle-label">{t('关联文章', 'Linked Article')}</label>
              <select
                className="bottle-select"
                value={postSlug}
                disabled={lockPost}
                onChange={(e) => setPostSlug(e.target.value)}
              >
                {posts.map((p) => (
                  <option key={p.slug} value={p.slug}>
                    {lang === 'zh' ? p.title : p.titleEn}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Ruled Cotton-Paper Message Area */}
          <div className="bottle-field">
            <label className="bottle-label">
              {t('想说的话 *', 'Your Message *')}
            </label>
            <textarea
              className="bottle-textarea"
              rows={5}
              required
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder={t(
                '比如读完某篇文章的灵感、一句温柔的问候、或者一首你喜欢的小诗……',
                'A thought inspired by a post, a gentle hello, or a line of poetry...'
              )}
            />
          </div>

          {/* Optional Name & Optional Contact */}
          <div className="bottle-optional-grid">
            <div className="bottle-field">
              <label className="bottle-label">{t('署名（可选）', 'Name (optional)')}</label>
              <input
                type="text"
                className="bottle-input"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder={t('默认：匿名旅人', 'Default: Anonymous Traveler')}
              />
            </div>

            <div className="bottle-field">
              <label className="bottle-label">{t('联系方式（可选）', 'Contact (optional)')}</label>
              <input
                type="text"
                className="bottle-input"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder={t('邮箱 / 个人博客 / X 账号', 'Email / Website / X handle')}
              />
            </div>
          </div>

          <div className="bottle-form-footer">
            <span className="bottle-storage-hint">
              {isCloudSyncEnabled
                ? t('✦ 云端漂流瓶已连接，提交后全站可见', '✦ Cloud sync active — visible to all visitors')
                : t('✦ 当前即时保存在本机浏览器（配置 Supabase 后全站互通）', '✦ Saved instantly in this browser (configure Supabase for global sync)')}
            </span>

            <button type="submit" className="bottle-submit-btn" disabled={submitting || !content.trim()}>
              <Send size={14} />
              <span>{submitting ? t('封缄中...', 'Sealing...') : t('封缄投递', 'Seal & Send')}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
