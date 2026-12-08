import React, { useEffect, useState } from 'react';
import {
  Award,
  BookOpen,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FileText,
  Github,
  GraduationCap,
  Heart,
  Linkedin,
  Mail,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { TopBar } from '../components/TopBar';
import { PressedFlowerBackdrop } from '../components/PressedFlowerBackdrop';
import { ABOUT_FULL, PROFILE, SocialLink } from '../data/about';
import { assetUrl } from '../utils/assetUrl';
import { useLang } from '../i18n/LanguageContext';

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

const ABOUT_TOC_ITEMS = [
  { id: 'about-bio', zh: '关于我', en: 'About Me' },
  { id: 'about-news', zh: '最新动态', en: "Yufei's Latest News" },
  { id: 'about-publications', zh: '学术发表', en: 'Publications' },
  { id: 'about-awards', zh: '项目与奖项', en: 'Projects & Awards' },
  { id: 'about-skills', zh: '技能', en: 'Skills' },
  { id: 'about-hobbies', zh: '热爱与生活', en: 'Hobbies & Interests' },
];

export const AboutPage: React.FC = () => {
  const { lang, t } = useLang();
  const [showOlderNews, setShowOlderNews] = useState(false);
  const [activeId, setActiveId] = useState('about-bio');

  const recentNews = ABOUT_FULL.news.filter((n) => !n.older);
  const olderNews = ABOUT_FULL.news.filter((n) => n.older);

  const phdPubs = ABOUT_FULL.publications.filter((p) => p.period === 'phd');
  const phdOtherPubs = ABOUT_FULL.publications.filter((p) => p.period === 'phd-other');
  const undergradPubs = ABOUT_FULL.publications.filter((p) => p.period === 'undergrad');

  const bioParagraphs = lang === 'zh' ? ABOUT_FULL.bioParagraphsZh : ABOUT_FULL.bioParagraphsEn;

  useEffect(() => {
    const onScroll = () => {
      let current = ABOUT_TOC_ITEMS[0].id;
      for (const item of ABOUT_TOC_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= 140) {
          current = item.id;
        }
      }
      setActiveId(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      setActiveId(id);
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      {/* Mixed-species pressed flowers behind the About page */}
      <PressedFlowerBackdrop variant="mixed" />

      <TopBar backTo="/" backLabelZh="返回藤蔓首页" backLabelEn="Back to Vine Home" solid />

      <main className="about-page-shell">
        <div className="about-layout">
          <article className="about-detail-card linen-paper linen-stitched">
            {/* Header with Avatar + Name + Social Links */}
            <header className="about-detail-header">
              <div className="avatar-medallion" style={{ width: 146, height: 146, cursor: 'default' }}>
                <img src={assetUrl(PROFILE.avatar)} alt={PROFILE.nameEn} />
              </div>

              <div>
                <h1
                  style={{
                    margin: '0 0 6px',
                    fontFamily: 'var(--font-serif)',
                    fontSize: 'clamp(30px, 4vw, 40px)',
                    fontWeight: 700,
                    color: 'var(--ink-primary)',
                  }}
                >
                  {lang === 'zh' ? `${PROFILE.nameZh} · ${PROFILE.nameEn}` : `${PROFILE.nameEn} (${PROFILE.nameZh})`}
                </h1>
                <p style={{ margin: '0 0 8px', fontSize: 15, fontWeight: 600, color: 'var(--forest-mid)' }}>
                  {t(PROFILE.roleZh, PROFILE.roleEn)}
                </p>
                <p style={{ margin: '0 0 14px', fontSize: 14.5, color: 'var(--ink-secondary)', fontStyle: 'italic' }}>
                  “{t(PROFILE.taglineZh, PROFILE.taglineEn)}”
                </p>

                <div className="social-row" style={{ flexWrap: 'wrap' }}>
                  {PROFILE.socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target={s.kind === 'email' ? undefined : '_blank'}
                      rel={s.kind === 'email' ? undefined : 'noopener noreferrer'}
                      className="linen-pill-btn"
                      style={{ padding: '5px 12px', fontSize: 12.5 }}
                    >
                      <SocialIcon kind={s.kind} />
                      <span>{s.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </header>

            {/* Bio Section */}
            <section id="about-bio" className="about-section">
              <h2 className="about-section-title">
                <span>{t('关于我', 'About Me')}</span>
              </h2>
              <div className="linen-prose">
                {bioParagraphs.map((p, idx) => (
                  <p key={idx} dangerouslySetInnerHTML={{ __html: p }} />
                ))}
              </div>
            </section>

            {/* Latest News */}
            <section id="about-news" className="about-section">
              <h2 className="about-section-title">
                <Sparkles size={20} color="var(--forest-mid)" />
                <span>{t('最新动态', "Yufei's Latest News")}</span>
              </h2>

              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                {recentNews.map((item, idx) => (
                  <li
                    key={idx}
                    style={{
                      padding: '12px 16px',
                      borderRadius: 12,
                      background: 'rgba(242, 236, 224, 0.56)',
                      border: '1px solid rgba(132, 114, 86, 0.2)',
                      lineHeight: 1.65,
                      fontSize: 14.5,
                    }}
                  >
                    <span style={{ marginRight: 8 }}>{item.emoji}</span>
                    <strong style={{ color: 'var(--forest-deep)', marginRight: 8 }}>{item.date}:</strong>
                    <span>{t(item.zh, item.en)}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className="linen-pill-btn"
                style={{ marginTop: 12 }}
                onClick={() => setShowOlderNews((v) => !v)}
              >
                {showOlderNews ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                <span>{t('更早动态 (2024)', 'Older News (2024)')}</span>
              </button>

              {showOlderNews && (
                <ul
                  style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: '10px 0 0',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                  }}
                >
                  {olderNews.map((item, idx) => (
                    <li
                      key={idx}
                      style={{
                        padding: '11px 16px',
                        borderRadius: 12,
                        background: 'rgba(242, 236, 224, 0.38)',
                        border: '1px dashed rgba(132, 114, 86, 0.26)',
                        lineHeight: 1.62,
                        fontSize: 14,
                        color: 'var(--ink-secondary)',
                      }}
                    >
                      <span style={{ marginRight: 8 }}>{item.emoji}</span>
                      <strong style={{ color: 'var(--forest-deep)', marginRight: 8 }}>{item.date}:</strong>
                      <span>{t(item.zh, item.en)}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            {/* Publications */}
            <section id="about-publications" className="about-section">
              <h2 className="about-section-title">
                <BookOpen size={20} color="var(--forest-mid)" />
                <span>{t('学术发表', 'Publications')}</span>
              </h2>

              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 20, color: 'var(--ink-secondary)', margin: '0 0 12px' }}>
                {t('博士阶段 · PhD-Candidate Period', 'PhD-Candidate Period')}
              </h3>
              {phdPubs.map((pub) => (
                <div key={pub.title} className="about-pub-card">
                  <h4 className="about-pub-title">{pub.title}</h4>
                  <p className="about-pub-authors" dangerouslySetInnerHTML={{ __html: pub.authorsHtml }} />
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10, marginTop: 8 }}>
                    <span className="about-pub-venue">{pub.venue}</span>
                    {pub.linkHref && (
                      <a
                        href={pub.linkHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 4,
                          fontSize: 13,
                          color: 'var(--forest-mid)',
                          fontWeight: 600,
                        }}
                      >
                        <span>{pub.linkLabel}</span>
                        <ExternalLink size={13} />
                      </a>
                    )}
                  </div>
                  {(pub.noteZh || pub.noteEn) && (
                    <p style={{ margin: '8px 0 0', fontSize: 13.5, color: 'var(--ink-muted)' }}>
                      {t(pub.noteZh || '', pub.noteEn || '')}
                    </p>
                  )}
                </div>
              ))}

              {phdOtherPubs.length > 0 && (
                <>
                  <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: 17, color: 'var(--ink-muted)', margin: '14px 0 10px' }}>
                    {t('其他合作研究 · Others', 'Others')}
                  </h4>
                  {phdOtherPubs.map((pub) => (
                    <div key={pub.title} className="about-pub-card">
                      <h4 className="about-pub-title">{pub.title}</h4>
                      <p className="about-pub-authors" dangerouslySetInnerHTML={{ __html: pub.authorsHtml }} />
                    </div>
                  ))}
                </>
              )}

              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 20, color: 'var(--ink-secondary)', margin: '20px 0 12px' }}>
                {t('本科阶段 · Undergraduate Period', 'Undergraduate Period')}
              </h3>
              {undergradPubs.map((pub) => (
                <div key={pub.title} className="about-pub-card">
                  <h4 className="about-pub-title">{pub.title}</h4>
                  <p className="about-pub-authors" dangerouslySetInnerHTML={{ __html: pub.authorsHtml }} />
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10, marginTop: 8 }}>
                    <span className="about-pub-venue">{pub.venue}</span>
                    {pub.linkHref && (
                      <a
                        href={pub.linkHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 4,
                          fontSize: 13,
                          color: 'var(--forest-mid)',
                          fontWeight: 600,
                        }}
                      >
                        <span>{pub.linkLabel}</span>
                        <ExternalLink size={13} />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </section>

            {/* Projects & Awards */}
            <section id="about-awards" className="about-section">
              <h2 className="about-section-title">
                <Award size={20} color="var(--ginkgo-gold)" />
                <span>{t('项目与奖项', 'Projects & Awards')}</span>
              </h2>
              <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.9, color: 'var(--ink-secondary)', fontSize: 15 }}>
                {ABOUT_FULL.awards.map((a, idx) => (
                  <li key={idx}>{t(a.zh, a.en)}</li>
                ))}
              </ul>
            </section>

            {/* Skills */}
            <section id="about-skills" className="about-section">
              <h2 className="about-section-title">
                <Wrench size={20} color="var(--forest-mid)" />
                <span>{t('技能', 'Skills')}</span>
              </h2>
              <div className="about-two-col">
                <div className="about-mini-panel">
                  <h3 style={{ margin: '0 0 10px', fontFamily: 'var(--font-serif)', fontSize: 20, color: 'var(--forest-deep)' }}>
                    {t('语言能力', 'Languages')}
                  </h3>
                  {ABOUT_FULL.skills.languages.map((item) => (
                    <div key={item.nameEn} style={{ marginBottom: 10 }}>
                      <strong style={{ fontSize: 14.5 }}>{t(item.nameZh, item.nameEn)}</strong>
                      <p style={{ margin: '2px 0 0', fontSize: 13.5, color: 'var(--ink-secondary)' }}>
                        {t(item.descZh, item.descEn)}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="about-mini-panel">
                  <h3 style={{ margin: '0 0 10px', fontFamily: 'var(--font-serif)', fontSize: 20, color: 'var(--forest-deep)' }}>
                    {t('科研与工程', 'Academic & Engineering')}
                  </h3>
                  {ABOUT_FULL.skills.academic.map((item) => (
                    <div key={item.nameEn} style={{ marginBottom: 10 }}>
                      <strong style={{ fontSize: 14.5 }}>{t(item.nameZh, item.nameEn)}</strong>
                      <p style={{ margin: '2px 0 0', fontSize: 13.5, color: 'var(--ink-secondary)', lineHeight: 1.6 }}>
                        {t(item.descZh, item.descEn)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Hobbies */}
            <section id="about-hobbies" className="about-section">
              <h2 className="about-section-title">
                <Heart size={20} color="var(--blossom-clay)" />
                <span>{t('热爱与生活', 'Hobbies & Interests')}</span>
              </h2>
              <div className="about-two-col">
                {ABOUT_FULL.hobbies.map((group) => (
                  <div key={group.groupEn} className="about-mini-panel">
                    <h3 style={{ margin: '0 0 10px', fontFamily: 'var(--font-serif)', fontSize: 20, color: 'var(--forest-deep)' }}>
                      {t(group.groupZh, group.groupEn)}
                    </h3>
                    <ul style={{ margin: 0, paddingLeft: 18, lineHeight: 1.78, fontSize: 14, color: 'var(--ink-secondary)' }}>
                      {group.items.map((it, i) => (
                        <li key={i}>{t(it.zh, it.en)}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          </article>

          {/* Sticky Table of Contents for About Page */}
          <aside className="post-toc linen-paper" aria-label={t('页面目录', 'Profile Contents')}>
            <h2 className="post-toc-title" style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
              <FileText size={19} color="var(--forest-mid)" />
              <span>{t('手札目录', 'Profile Index')}</span>
            </h2>
            <ul className="post-toc-list">
              {ABOUT_TOC_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`post-toc-link lvl-1 ${activeId === item.id ? 'is-active' : ''}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.id);
                    }}
                  >
                    {t(item.zh, item.en)}
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </main>
    </div>
  );
};
