import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Feather, MessageCircle } from 'lucide-react';
import { GuestbookMessage } from '../data/comments';
import { formatCommentDate, getInitialMessages, loadAllMessages } from '../data/commentStore';
import { BottleComposerModal } from './BottleComposerModal';
import { useLang } from '../i18n/LanguageContext';

interface PostCommentsSectionProps {
  postSlug: string;
}

export const PostCommentsSection: React.FC<PostCommentsSectionProps> = ({ postSlug }) => {
  const { lang, t } = useLang();
  const [allMessages, setAllMessages] = useState<GuestbookMessage[]>(() => getInitialMessages());
  const [composerOpen, setComposerOpen] = useState(false);

  useEffect(() => {
    let active = true;
    loadAllMessages().then((list) => {
      if (active) setAllMessages(list);
    });
    return () => {
      active = false;
    };
  }, [postSlug]);

  const postComments = allMessages.filter((m) => m.kind === 'article' && m.postSlug === postSlug);

  const handleSubmitted = (msg: GuestbookMessage) => {
    setAllMessages((prev) => [msg, ...prev.filter((m) => m.id !== msg.id)]);
  };

  return (
    <section className="post-comments-card linen-paper" aria-label={t('文章评论', 'Article Comments')}>
      <div className="post-comments-header">
        <div>
          <h2 className="post-comments-title">
            <MessageCircle size={19} color="var(--forest-mid)" />
            <span>
              {t('文章叶笺', 'Article Notes')} ({postComments.length})
            </span>
          </h2>
          <p className="post-comments-sub">
            {t('留在这里的评论也会同步收入留言页的「文章留言」叶子云中。', 'Comments left here also appear in the Guestbook Leaf Cloud.')}
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <button
            type="button"
            className="guestbook-compose-btn"
            style={{ padding: '8px 16px', fontSize: 13.5 }}
            onClick={() => setComposerOpen(true)}
          >
            <Feather size={14} />
            <span>{t('写下这篇文章的留言', 'Leave a Note')}</span>
          </button>
          <Link to="/guestbook" className="linen-pill-btn">
            <span>{t('全部留言墙', 'Guestbook')}</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      {postComments.length === 0 ? (
        <div className="post-comments-empty">
          {t('还没有读者在这里留下叶笺，点击右上角投递第一只漂流瓶吧～', 'No notes on this article yet — be the first to drop a bottle.')}
        </div>
      ) : (
        <div className="post-comments-list">
          {postComments.map((c) => (
            <div key={c.id} className="post-comment-item">
              <div className="post-comment-head">
                <strong className="post-comment-author">
                  {c.author}
                  {c.migrated && (
                    <span className="migrated-pill">{t('旧站归档', 'Archived')}</span>
                  )}
                </strong>
                <span className="post-comment-date">{formatCommentDate(c.createdAt, lang)}</span>
              </div>
              <p className="post-comment-body">{c.content}</p>

              {c.replies && c.replies.length > 0 && (
                <div className="post-comment-replies">
                  {c.replies.map((r) => (
                    <div key={r.id} className="leaf-reply-item">
                      <div className="leaf-reply-head">
                        <strong>
                          {r.author}
                          {r.isOwner && <span className="owner-badge">{t('博主', 'Author')}</span>}
                        </strong>
                        <span>{formatCommentDate(r.createdAt, lang)}</span>
                      </div>
                      <p>{r.content}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <BottleComposerModal
        open={composerOpen}
        defaultKind="article"
        defaultPostSlug={postSlug}
        lockPost
        onClose={() => setComposerOpen(false)}
        onSubmitted={(msg) => handleSubmitted(msg)}
      />
    </section>
  );
};
