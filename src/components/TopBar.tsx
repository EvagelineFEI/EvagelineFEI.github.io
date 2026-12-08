import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Leaf } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';

interface TopBarProps {
  backTo?: string;
  backLabelZh?: string;
  backLabelEn?: string;
  solid?: boolean;
  showHomeBrand?: boolean;
}

export const TopBar: React.FC<TopBarProps> = ({
  backTo,
  backLabelZh = '返回藤蔓首页',
  backLabelEn = 'Back to Vine Home',
  solid = false,
  showHomeBrand = false,
}) => {
  const { lang, setLang, t } = useLang();

  return (
    <header className={`top-bar ${solid ? 'top-bar--solid' : ''}`}>
      <div className="top-bar-group">
        {backTo ? (
          <Link to={backTo} className="linen-pill-btn">
            <ArrowLeft size={15} />
            <span>{t(backLabelZh, backLabelEn)}</span>
          </Link>
        ) : showHomeBrand ? (
          <Link to="/" className="linen-pill-btn" aria-label="Home">
            <Leaf size={15} color="#3F6B4C" />
            <span style={{ fontFamily: 'var(--font-serif)', fontWeight: 700, fontSize: 15 }}>
              {t('俞菲的亚麻手札', "Yufei's Linen Notes")}
            </span>
          </Link>
        ) : (
          <div />
        )}
      </div>

      <div className="top-bar-group">
        <div className="lang-toggle" role="group" aria-label="Language switcher">
          <button
            type="button"
            className={lang === 'zh' ? 'active' : ''}
            onClick={() => setLang('zh')}
          >
            中文
          </button>
          <button
            type="button"
            className={lang === 'en' ? 'active' : ''}
            onClick={() => setLang('en')}
          >
            EN
          </button>
        </div>
      </div>
    </header>
  );
};
