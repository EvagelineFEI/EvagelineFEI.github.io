import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PROFILE } from '../data/about';
import { useLang } from '../i18n/LanguageContext';

export const AboutCard: React.FC = () => {
  const navigate = useNavigate();
  const { lang, t } = useLang();

  const openAbout = () => navigate('/about');

  return (
    <div
      className="letterpress-card"
      role="button"
      tabIndex={0}
      onClick={openAbout}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openAbout();
        }
      }}
      aria-label={t('翻开李俞菲个人介绍手札', 'Open Yufei Li full profile')}
    >
      {/* Traditional small seal stamp echoing calligraphy & poetry */}
      <div className="seal-stamp" aria-hidden="true">
        菲
      </div>

      <p className="letterpress-eyebrow">
        {t('香港科技大学 · 计算机系博士生', 'HKUST · CSE PhD')}
      </p>

      <h1 className="letterpress-name">
        {lang === 'zh' ? PROFILE.nameZh : PROFILE.nameEn}
      </h1>
      <span className="letterpress-name-alt">
        {lang === 'zh' ? PROFILE.nameEn : PROFILE.nameZh}
      </span>

      <div className="letterpress-rule" aria-hidden="true" />

      <p className="letterpress-motto">
        “{t(PROFILE.taglineZh, PROFILE.taglineEn)}”
      </p>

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
  );
};
