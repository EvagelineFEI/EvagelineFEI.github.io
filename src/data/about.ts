export interface SocialLink {
  label: string;
  href: string;
  kind: 'github' | 'scholar' | 'openreview' | 'linkedin' | 'x' | 'X' | 'twitter' | 'email';
}

export interface NewsItem {
  date: string;
  emoji: string;
  zh: string;
  en: string;
  older?: boolean;
}

export interface PublicationItem {
  title: string;
  authorsHtml: string;
  venue: string;
  noteZh?: string;
  noteEn?: string;
  linkLabel?: string;
  linkHref?: string;
  period: 'phd' | 'phd-other' | 'undergrad';
}

export const PROFILE = {
  nameEn: 'Yufei Li',
  nameZh: '李俞菲',
  avatar: 'images/profile/feifei_1.jpeg',
  roleEn: 'PhD Student · CSE @ HKUST',
  roleZh: '香港科技大学 (HKUST) 计算机系博士生',
  taglineZh: '一起探索技术与抽象，人文与哲学之美吧！',
  taglineEn: 'Exploring the beauty of technology & abstraction, humanities & philosophy.',
  shortBioEn:
    'PhD student in CSE at HKUST, advised by Prof. Yangqiu Song. Researching Neural Databases, Abductive Reasoning, and AI-Driven Deep Discovery.',
  shortBioZh:
    '香港科技大学（HKUST）计算机科学与工程系博士生，师从宋阳秋教授。研究聚焦神经网络数据库、溯因推理与 AI 驱动的深度探索发现。',
  researchTags: [
    { zh: '神经网络数据库', en: 'Neural Database' },
    { zh: '溯因推理', en: 'Abductive Reasoning' },
    { zh: 'AI 深度探索发现', en: 'AI Deep Discovery' },
  ],
  latestHighlight: {
    date: '2026.08',
    zh: 'NGDBench 被 EMNLP 2026 Findings 录用',
    en: 'NGDBench accepted by EMNLP 2026 Findings',
  },
  socials: [
    { label: 'GitHub', href: 'https://github.com/EvagelineFEI', kind: 'github' },
    {
      label: 'Google Scholar',
      href: 'https://scholar.google.com/citations?user=hPPKhD4AAAAJ&hl=en',
      kind: 'scholar',
    },
    { label: 'OpenReview', href: 'https://openreview.net/profile?id=~LI_Yufei2', kind: 'openreview' },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/%E4%BF%9E%E8%8F%B2-%E6%9D%8E-a69454331/',
      kind: 'linkedin',
    },
    {
      label: 'X',
      href: 'https://x.com/YufeiLiBei',
      kind: 'X',
    },
    { label: 'Email', href: 'mailto:ylivm@connect.ust.hk', kind: 'email' },
  ] as SocialLink[],
};

export const ABOUT_FULL = {
  bioParagraphsEn: [
    'I am Yufei Li (俞菲), a PhD student in the Department of Computer Science and Engineering at HKUST (The Hong Kong University of Science and Technology), advised by Prof. <a href="https://www.cse.ust.hk/~yqsong/" target="_blank" rel="noopener noreferrer"><strong>Yangqiu Song</strong></a>. My research interests include <strong>Neural Database</strong>, <strong>Abductive Reasoning</strong>, and <strong>AI-Driven Deep Discovery and Research</strong>.',
    'When I was an undergraduate, I was fortunate to be in <a href="https://ids-lab-asia.github.io/" target="_blank" rel="noopener noreferrer"><strong>IDs Lab | SCU</strong></a>, where I studied and grew with my dear advisor and lab-mates. Before that, I worked with <a href="https://cs.scu.edu.cn/info/1289/17180.htm" target="_blank" rel="noopener noreferrer"><strong>Prof. Yuanhang Zheng</strong></a> on Intelligent Decision.',
  ],
  bioParagraphsZh: [
    '我是俞菲（Yufei Li），目前在香港科技大学（HKUST）计算机科学与工程系攻读博士学位，师从 <a href="https://www.cse.ust.hk/~yqsong/" target="_blank" rel="noopener noreferrer"><strong>宋阳秋（Yangqiu Song）教授</strong></a>。我的研究兴趣包括 <strong>神经网络数据库（Neural Database）</strong>、<strong>溯因推理（Abductive Reasoning）</strong> 以及 <strong>AI 驱动的深度探索与科研发现（AI-Driven Deep Discovery &amp; Research）</strong>。',
    '本科期间，我有幸加入四川大学 <a href="https://ids-lab-asia.github.io/" target="_blank" rel="noopener noreferrer"><strong>IDs Lab | SCU</strong></a>，与亲爱的导师和实验室伙伴们一同学习与成长；此前也曾跟随 <a href="https://cs.scu.edu.cn/info/1289/17180.htm" target="_blank" rel="noopener noreferrer"><strong>郑远航教授</strong></a> 从事智能决策方向的研究。',
  ],
  news: [
    {
      date: '2026.10',
      emoji: '🇭🇺',
      en: 'Thanks EMNLP! I visited Budapest,Vienna and Istanbul. This is my first time to Europe and being abroad.😝 I am really moved by the beautiful culture and history there, also with mamy thoughts...',
      zh: '我去了布达佩斯、维也纳和伊斯坦布尔。这是我第一次去欧洲，也是第一次出国。😝 我对那里美丽的文化和历史感到非常感动，也产生了许多思考...',
    },
    {
      date: '2026.8',
      emoji: '🇭🇺',
      en: 'NGDBench is accepted by EMNLP 2026💚! Looking forward to doing more interesting exploration. See you again, EMNLP~ 😝',
      zh: 'NGDBench 被 EMNLP 2026 录用啦💚！期待继续更多有趣的探索，EMNLP 再次相见~ 😝',
    },
    {
      date: '2025.11',
      emoji: '😺',
      en: 'Thanks to the support of Prof. Yangqiu Song, I traveled to Suzhou and attended EMNLP 2025, where I made new friends and got to know what is going on in the NLP community. (Beautiful Suzhou, with well-preserved culture, is a delicate artwork💚)',
      zh: '感谢宋老师的支持，我前往苏州参加了 EMNLP 2025，结识了许多新朋友，也近距离感受了 NLP 社区的前沿脉动。（文化底蕴深厚的苏州，本身就是一件精巧的艺术品💚）',
    },
    {
      date: '2024.12',
      emoji: '🎄',
      older: true,
      en: 'GPTuner (the VLDB 2024 work) is selected for the 2024 ACM SIGMOD Research Highlight Awards! Thanks my senior Jiale who is talented and supported!',
      zh: 'GPTuner（VLDB 2024 论文）入选 2024 ACM SIGMOD Research Highlight Awards！感谢才华横溢、对我很有耐心的劳大。',
    },
    {
      date: '2024.8',
      emoji: '🎄',
      older: true,
      en: 'I presented GPTuner at VLDB 2024! I was really excited about what I learned at the conference and became even more interested in DB & AI research.',
      zh: '在 VLDB 2024 现场展示了 GPTuner！在会议上收获颇丰，也让我对 DB & AI 交叉研究产生了更浓厚的兴趣。',
    },
  ] as NewsItem[],
  publications: [
    {
      period: 'phd',
      title: 'NGDBench: Towards Neural Graph Data Management',
      authorsHtml: '<em><u>Yufei Li</u>, Yisen Gao, Jiaxuan Xiong, Jiaxin Bai, et al.</em>',
      venue: 'EMNLP 2026 Findings',
      noteEn: '😺 Sincere gratitude to my senior Jiaxin and my labmates.',
      noteZh: '😺 衷心感谢师兄 Jiaxin 与实验室伙伴们的支持与同行。',
      linkLabel: 'Dataset on Hugging Face',
      linkHref: 'https://huggingface.co/datasets/FeifeiCS/NGDBench',
    },
    {
      period: 'phd-other',
      title: 'PatchWorld: Gradient-Free Optimization of Executable World Models',
      authorsHtml: '<em>Jiaxin Bai, et al.</em>',
      venue: 'Research Preprint / Collaboration',
    },
    {
      period: 'undergrad',
      title: 'GPTuner: A Manual-Reading Database Tuning System via GPT-Guided Bayesian Optimization',
      authorsHtml:
        'Jiale Lao, Yibo Wang, <strong><u>Yufei Li</u></strong>, Jianping Wang, Yunjia Zhang, Zhiyuan Chen, Wanghu Chen, Mingjie Tang, Jianguo Wang',
      venue: 'VLDB 2024 · 2024 ACM SIGMOD Research Highlight Award',
      linkLabel: 'vldb.org/pvldb/vol17/p1939-tang.pdf',
      linkHref: 'http://vldb.org/pvldb/vol17/p1939-tang.pdf',
    },
    {
      period: 'undergrad',
      title: 'A Demonstration of GPTuner: A GPT-Based Manual-Reading Database Tuning System',
      authorsHtml:
        'Jiale Lao*, Yibo Wang*, <strong><u>Yufei Li*</u></strong>, Jianping Wang, Yunjia Zhang, Zhiyuan Chen, Wanghu Chen, Mingjie Tang, Jianguo Wang',
      venue: 'SIGMOD Demo 2024',
      linkLabel: "GPTuner Demo (SIGMOD'24) — YouTube",
      linkHref: 'https://www.youtube.com/watch?v=Hz5Zck-9TlA',
    },
    {
      period: 'undergrad',
      title:
        'Intelligent bi-objective optimization method for large-scale group decision-making based on hesitant fuzzy linguistic preference relations with granularity level',
      authorsHtml: 'Yuanhang Zheng, Zeshui Xu, <strong><u>Yufei Li*</u></strong>, Zhang Yi <em>(*The only student author)</em>',
      venue: 'IEEE Transactions on Fuzzy Systems, 2024',
      linkLabel: 'IEEE Xplore Document',
      linkHref: 'https://ieeexplore.ieee.org/document/10557532',
    },
  ] as PublicationItem[],
  awards: [
    {
      en: 'National College Students Mathematical Contest in Modeling — First Prize (Provincial)',
      zh: '全国大学生数学建模竞赛 — 省级一等奖',
    },
    {
      en: 'Asia and Pacific Mathematical Contest in Modeling — First Prize (National)',
      zh: '亚太地区大学生数学建模竞赛 — 国家级一等奖',
    },
    {
      en: 'Easy-English: An English-Learning Website',
      zh: 'Easy-English：独立构建的英语学习网站项目',
    },
  ],
  skills: {
    languages: [
      { nameZh: '中文', nameEn: 'Chinese', descZh: '母语', descEn: 'Native speaker' },
      { nameZh: '英语', nameEn: 'English', descZh: '流利工作语言', descEn: 'Proficient speaker' },
    ],
    academic: [
      {
        nameZh: 'Python, C/C++, SQL, Java',
        nameEn: 'Python, C & C++, SQL, Java',
        descZh: '享受写代码与通过编程创造新事物的过程。',
        descEn: 'I enjoy coding and creating new things by programming.',
      },
      {
        nameZh: '技术写作',
        nameEn: 'Technical Writing',
        descZh: '热爱撰写技术文章，希望用清晰、朴素且实用的方式把复杂概念讲明白，让学习变得更轻松。',
        descEn:
          'I enjoy writing about technical subjects—my motivation is explaining things in simple, practical terms to make them easier for others.',
      },
    ],
  },
  hobbies: [
    {
      groupZh: '艺术与音乐',
      groupEn: 'Arts & Music',
      items: [
        {
          zh: '绘画：创作过一系列原创小漫画。',
          en: 'Drawing: I have a series of self-designed comics.',
        },
        {
          zh: '书法与写诗：喜欢写小诗，再用书法把它落于纸上。',
          en: 'Calligraphy: I love creating poems and writing them down with calligraphy.',
        },
        {
          zh: '音乐与音乐剧：苏打绿（SodaGreen）的忠实乐迷 ✨',
          en: 'Music & Musicals: A big fan of SodaGreen ✨',
        },
      ],
    },
    {
      groupZh: '运动与自然',
      groupEn: 'Exercise & Outdoors',
      items: [
        { zh: '羽毛球 🏸', en: 'Badminton 🏸' },
        { zh: '徒步远足 🚶‍♀️', en: 'Hiking 🚶‍♀️' },
        { zh: '骑行 🚴‍♀️', en: 'Cycling 🚴‍♀️' },
      ],
    },
    {
      groupZh: '心理学',
      groupEn: 'Psychology',
      items: [
        {
          zh: '对心理学很感兴趣，并参与过一些心理志愿服务。我相信理解心理学是通往个体幸福的重要钥匙 💚',
          en: "I'm deeply interested in psychology and have engaged in related voluntary work. I believe understanding psychology holds the key to individual happiness 💚",
        },
      ],
    },
  ],
};
