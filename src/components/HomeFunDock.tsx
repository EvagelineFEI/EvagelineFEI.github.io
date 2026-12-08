import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLang } from '../i18n/LanguageContext';

interface FunItem {
  id: 'music' | 'guestbook' | 'poem';
  titleZh: string;
  titleEn: string;
  subZh: string;
  subEn: string;
  toastZh: string;
  toastEn: string;
  accent: string;
  ribbonColors: [string, string, string];
}

const FUN_ITEMS: FunItem[] = [
  {
    id: 'music',
    titleZh: '点歌',
    titleEn: 'Music Box',
    subZh: '八音盒 · 敬请期待',
    subEn: 'Winding up soon',
    toastZh: '🎵 八音盒正在轻轻上发条，点歌功能即将上线…',
    toastEn: '🎵 The music box is winding up — song requests coming soon…',
    accent: '#486B51',
    ribbonColors: ['#6E9275', '#C8AE6B', '#B6A8CE'],
  },
  {
    id: 'guestbook',
    titleZh: '留言',
    titleEn: 'Guestbook',
    subZh: '漂流瓶叶笺 · 进入留言墙',
    subEn: 'Open Leaf Cloud Guestbook',
    toastZh: '',
    toastEn: '',
    accent: '#9E6258',
    ribbonColors: ['#C78A7E', '#DFC686', '#86A38A'],
  },
  {
    id: 'poem',
    titleZh: '读点诗',
    titleEn: 'Read a Poem',
    subZh: '鹅毛信笺 · 敬请期待',
    subEn: 'Poetry cards soon',
    toastZh: '🪶 鹅毛笔正蘸墨抄诗，随机读诗小笺即将上线…',
    toastEn: '🪶 Dipping the quill in ink — curated poetry sheets coming soon…',
    accent: '#8D7335',
    ribbonColors: ['#C5AA61', '#A496C6', '#7F9E84'],
  },
];

/** Hand-crafted Botanical Linen Icons (enlarged 36px for crisp prominence) */
function FunIcon({ id }: { id: FunItem['id'] }) {
  if (id === 'music') {
    // Antique Music Box (八音盒) with tiny crank key and floating note
    return (
      <svg width="36" height="36" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect x="6" y="14" width="18" height="12" rx="2.5" stroke="#3D5A44" strokeWidth="1.55" fill="#F4ECDC" />
        <path d="M6 14 L10 8 L26 8 L24 14" stroke="#3D5A44" strokeWidth="1.45" strokeLinejoin="round" fill="#EAE0CC" />
        <path d="M24 19 H28 M28 16.5 V21.5" stroke="#8F7538" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="10" y1="19" x2="20" y2="19" stroke="#8F7538" strokeWidth="1.4" strokeLinecap="round" strokeDasharray="2 2" />
        <path d="M16 12 V5.5 L20 4.5 V9.5" stroke="#486B51" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="14.6" cy="12" r="1.4" fill="#486B51" />
      </svg>
    );
  }
  if (id === 'guestbook') {
    // Wax-Sealed Linen Envelope (信封)
    return (
      <svg width="36" height="36" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect x="5" y="9" width="22" height="15" rx="2.5" stroke="#7E4D45" strokeWidth="1.55" fill="#F8F1E5" />
        <path d="M6 10.5 L16 18 L26 10.5" stroke="#7E4D45" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M6 23 L12.5 16.8 M26 23 L19.5 16.8" stroke="#7E4D45" strokeWidth="1.2" strokeLinecap="round" opacity="0.55" />
        <circle cx="16" cy="17.5" r="2.8" fill="#B56558" />
        <circle cx="16" cy="17.5" r="1.15" fill="#F8E9E4" opacity="0.72" />
      </svg>
    );
  }
  // Quill Pen & Parchment Letter Sheet (鹅毛笔和信笺)
  return (
    <svg width="36" height="36" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        d="M7 8.5 C7 7.4 7.9 6.5 9 6.5 H20.5 L23.5 9.5 V24.5 C23.5 25.6 22.6 26.5 21.5 26.5 H9 C7.9 26.5 7 25.6 7 24.5 V8.5 Z"
        stroke="#77612D"
        strokeWidth="1.5"
        fill="#FBF5E8"
      />
      <path d="M10.5 13 H18.5 M10.5 17 H16.5 M10.5 21 H15" stroke="#9B8449" strokeWidth="1.2" strokeLinecap="round" opacity="0.72" />
      <path
        d="M27.5 5.5 C23 6.5 18.5 10.5 16.2 17.5 C19.8 16.5 24.5 13 27.5 5.5 Z"
        fill="#C9B273"
        stroke="#6B5421"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path d="M26.5 6.8 L14.5 22.2" stroke="#5A4519" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

/** Playful Gift-Ribbon & Trinket Burst (springs out on hover, retracts smoothly on leave) */
function RibbonBurst({ item }: { item: FunItem }) {
  const [c1, c2, c3] = item.ribbonColors;
  return (
    <div className="fun-ribbon-burst" aria-hidden="true">
      {/* Curling satin gift ribbon streamer 1 (upper-left) */}
      <svg className="fun-popper fun-popper--r1" width="38" height="34" viewBox="0 0 38 34" fill="none">
        <path d="M32 30 C24 22 28 12 16 10 C8 8 4 14 2 6" stroke={c1} strokeWidth="2.2" strokeLinecap="round" />
      </svg>
      {/* Curling satin gift ribbon streamer 2 (upper-right) */}
      <svg className="fun-popper fun-popper--r2" width="32" height="36" viewBox="0 0 32 36" fill="none">
        <path d="M6 32 C12 22 4 14 18 10 C24 8 28 4 26 2" stroke={c2} strokeWidth="2.1" strokeLinecap="round" />
      </svg>
      {/* Curling satin gift ribbon streamer 3 (lower-left) */}
      <svg className="fun-popper fun-popper--r3" width="34" height="24" viewBox="0 0 34 24" fill="none">
        <path d="M30 6 C20 6 18 18 8 16 C4 15 2 18 2 20" stroke={c3} strokeWidth="2" strokeLinecap="round" />
      </svg>

      {/* Theme-specific popping mini charm 1 */}
      <span className="fun-popper fun-popper--c1" style={{ color: item.accent }}>
        {item.id === 'music' ? '♪' : item.id === 'guestbook' ? '✉' : '✦'}
      </span>
      {/* Theme-specific popping mini charm 2 */}
      <span className="fun-popper fun-popper--c2" style={{ color: c2 }}>
        {item.id === 'music' ? '♫' : item.id === 'guestbook' ? '♥' : '❀'}
      </span>
      {/* Tiny botanical petal confetti dot */}
      <span className="fun-popper fun-popper--dot1" style={{ background: c1 }} />
      <span className="fun-popper fun-popper--dot2" style={{ background: c3 }} />
    </div>
  );
}

export const HomeFunDock: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useLang();
  const [toast, setToast] = useState<string | null>(null);

  const handleClick = (item: FunItem) => {
    if (item.id === 'guestbook') {
      navigate('/guestbook');
      return;
    }
    const msg = t(item.toastZh, item.toastEn);
    setToast(msg);
    window.clearTimeout((window as unknown as { __funToastTimer?: number }).__funToastTimer);
    (window as unknown as { __funToastTimer?: number }).__funToastTimer = window.setTimeout(() => {
      setToast(null);
    }, 2800);
  };

  return (
    <>
      <aside className="home-fun-dock" aria-label={t('趣味小笺入口', 'Whimsical Shortcuts')}>
        {FUN_ITEMS.map((item) => (
          <div key={item.id} className="fun-btn-slot">
            <RibbonBurst item={item} />

            {/* Elastic ribbon tag popping out to the left on hover */}
            <div className="fun-ribbon-tag" style={{ borderColor: `${item.accent}40` }}>
              <span className="fun-ribbon-title" style={{ color: item.accent }}>
                {t(item.titleZh, item.titleEn)}
              </span>
              <span className="fun-ribbon-sub">{t(item.subZh, item.subEn)}</span>
            </div>

            {/* Tactile round linen-seal button */}
            <button
              type="button"
              className="fun-seal-btn"
              onClick={() => handleClick(item)}
              aria-label={`${t(item.titleZh, item.titleEn)} (${t(item.subZh, item.subEn)})`}
            >
              <FunIcon id={item.id} />
              <span className="fun-seal-mini-label">{t(item.titleZh, item.titleEn)}</span>
            </button>
          </div>
        ))}
      </aside>

      {toast && (
        <div className="fun-toast linen-paper" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </>
  );
};
