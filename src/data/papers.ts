import { BlogPost } from './posts';

/**
 * Paper & Project entries displayed under the "论文-项目介绍" (Papers & Projects) leaf.
 * Structured as BlogPost-compatible items so they seamlessly work in both the Botanical Cluster
 * scatter-gather view, live search, Grid view, AND open into the full Cover-Card Reader!
 */
export const PAPER_PROJECT_POSTS: BlogPost[] = [
  {
    slug: 'paper-ngdbench',
    title: 'NGDBench: 面向神经图数据管理的基准测试集',
    titleEn: 'NGDBench: Towards Neural Graph Data Management',
    date: '2026-08-15',
    readingMinutes: 6,
    categories: ['papers'],
    originalCategories: ['论文-项目介绍'],
    cover: 'images/covers/宇宙好美.jpg',
    excerpt: 'EMNLP 2026 Findings 录用 · 面向神经图数据管理（Neural Graph Data Management）的系统化基准与评测。',
    excerptEn: 'Accepted at EMNLP 2026 Findings — a comprehensive benchmark towards Neural Graph Data Management.',
    content: `
<h2>研究概览 / Overview</h2>
<p><strong>NGDBench: Towards Neural Graph Data Management</strong> 被 <strong>EMNLP 2026 Findings</strong> 录用，聚焦于大语言模型与神经网络在图数据管理与复杂推理任务上的能力评测与系统化研究。</p>
<ul>
  <li><strong>Authors:</strong> <u>Yufei Li</u>, Yisen Gao, Jiaxuan Xiong, Jiaxin Bai, et al.</li>
  <li><strong>Venue:</strong> EMNLP 2026 Findings</li>
  <li><strong>Affiliation:</strong> CSE @ HKUST (advised by Prof. Yangqiu Song)</li>
</ul>
<h2>数据集与开源链接 / Resources</h2>
<ul>
  <li>Hugging Face Dataset: <a href="https://huggingface.co/datasets/FeifeiCS/NGDBench" target="_blank" rel="noopener noreferrer">https://huggingface.co/datasets/FeifeiCS/NGDBench</a></li>
</ul>
<blockquote><p>😺 Sincere gratitude to my senior Jiaxin and my labmates. Looking forward to more interesting exploration!</p></blockquote>
`,
  },
  {
    slug: 'paper-patchworld',
    title: 'PatchWorld: 可执行世界模型的无梯度优化',
    titleEn: 'PatchWorld: Gradient-Free Optimization of Executable World Models',
    date: '2026-03-10',
    readingMinutes: 5,
    categories: ['papers'],
    originalCategories: ['论文-项目介绍'],
    cover: 'images/covers/片刻永恒-xvlq.jpg',
    excerpt: '博士阶段合作研究 · 探索可执行世界模型（Executable World Models）的无梯度优化框架。',
    excerptEn: 'PhD collaboration exploring gradient-free optimization methods for executable world models.',
    content: `
<h2>研究概览 / Overview</h2>
<p><strong>PatchWorld: Gradient-Free Optimization of Executable World Models</strong> 探索如何在无需反向传播梯度的条件下，对可执行世界模型进行高效迭代优化与结构化改进。</p>
<ul>
  <li><strong>Authors:</strong> Jiaxin Bai, Yufei Li, et al.</li>
  <li><strong>Research Direction:</strong> Executable World Models, AI-Driven Deep Discovery &amp; Optimization</li>
</ul>
`,
  },
  {
    slug: 'paper-gptuner',
    title: 'GPTuner: 基于大语言模型阅读手册的贝叶斯数据库调优系统',
    titleEn: 'GPTuner: A Manual-Reading Database Tuning System via GPT-Guided Bayesian Optimization',
    date: '2024-08-20',
    readingMinutes: 8,
    categories: ['papers'],
    originalCategories: ['论文-项目介绍'],
    cover: 'images/covers/无与伦比的美丽.jpg',
    excerpt: 'VLDB 2024 录用 · 入选 2024 ACM SIGMOD Research Highlight Awards！结合手册知识提取与粗细粒度贝叶斯优化。',
    excerptEn: 'VLDB 2024 & 2024 ACM SIGMOD Research Highlight Award — manual-reading database knob tuning via GPT-guided Bayesian Optimization.',
    content: `
<h2>论文简介 / Overview</h2>
<p><strong>GPTuner</strong> 利用大语言模型自动阅读并结构化整理数据库官方文档与调优手册中的专家知识，进而引导粗粒度到细粒度的贝叶斯优化（Coarse-to-Fine Bayesian Optimization），在大幅降低调优搜索开销的同时显著提升数据库吞吐与延迟表现。</p>
<ul>
  <li><strong>Authors:</strong> Jiale Lao, Yibo Wang, <strong><u>Yufei Li</u></strong>, Jianping Wang, Yunjia Zhang, Zhiyuan Chen, Wanghu Chen, Mingjie Tang, Jianguo Wang</li>
  <li><strong>Venue:</strong> Very Large Data Bases Conference (<strong>VLDB 2024</strong>)</li>
  <li><strong>Honor:</strong> 🎄 Selected for the <strong>2024 ACM SIGMOD Research Highlight Awards</strong>!</li>
</ul>
<h2>论文全文 / Paper PDF</h2>
<ul>
  <li>VLDB Proceedings: <a href="http://vldb.org/pvldb/vol17/p1939-tang.pdf" target="_blank" rel="noopener noreferrer">vldb.org/pvldb/vol17/p1939-tang.pdf</a></li>
</ul>
`,
  },
  {
    slug: 'paper-gptuner-demo',
    title: 'GPTuner 系统演示 (SIGMOD Demo 2024)',
    titleEn: 'A Demonstration of GPTuner: A GPT-Based Manual-Reading Database Tuning System',
    date: '2024-06-12',
    readingMinutes: 4,
    categories: ['papers'],
    originalCategories: ['论文-项目介绍'],
    cover: 'images/covers/春天-冬天.jpg',
    excerpt: 'SIGMOD Demo 2024 录用 · 交互式展示基于 GPT 的数据库手册知识提取与端到端自动参数调优流程。',
    excerptEn: 'SIGMOD Demo 2024 — interactive demonstration of GPT-based manual reading and end-to-end automated DBMS tuning.',
    content: `
<h2>系统演示 / System Demo</h2>
<p>本演示系统完整呈现了 GPTuner 从异构文档中自动构建调优知识湖（Tuning Lake）、识别关键旋钮参数与依赖关系，到实时驱动数据库在线调优的交互全过程。</p>
<ul>
  <li><strong>Authors:</strong> Jiale Lao*, Yibo Wang*, <strong><u>Yufei Li*</u></strong>, Jianping Wang, Yunjia Zhang, Zhiyuan Chen, Wanghu Chen, Mingjie Tang, Jianguo Wang</li>
  <li><strong>Venue:</strong> ACM SIGMOD Demo, 2024</li>
  <li><strong>Demo Video:</strong> <a href="https://www.youtube.com/watch?v=Hz5Zck-9TlA" target="_blank" rel="noopener noreferrer">GPTuner Demo (SIGMOD'24) — YouTube</a></li>
</ul>
`,
  },
  {
    slug: 'paper-ieee-tfs',
    title: '基于粒度的犹豫模糊语言偏好大规模群决策智能双目标优化',
    titleEn: 'Intelligent Bi-Objective Optimization for Large-Scale Group Decision-Making (IEEE TFS 2024)',
    date: '2024-05-18',
    readingMinutes: 6,
    categories: ['papers'],
    originalCategories: ['论文-项目介绍'],
    cover: 'images/covers/苏打绿.jpg',
    excerpt: 'IEEE Transactions on Fuzzy Systems 2024 录用（唯一学生作者）· 大规模群体决策的智能双目标共识优化方法。',
    excerptEn: 'Published in IEEE Transactions on Fuzzy Systems (2024, sole student author) on bi-objective large-scale group decision-making.',
    content: `
<h2>论文简介 / Overview</h2>
<p><strong>Intelligent bi-objective optimization method for large-scale group decision-making based on hesitant fuzzy linguistic preference relations with granularity level</strong> 发表于模糊系统领域顶级期刊 <em>IEEE Transactions on Fuzzy Systems</em>。</p>
<ul>
  <li><strong>Authors:</strong> Yuanhang Zheng, Zeshui Xu, <strong><u>Yufei Li*</u></strong>, Zhang Yi (<em>*The only student author</em>)</li>
  <li><strong>Journal:</strong> IEEE Transactions on Fuzzy Systems, 2024</li>
  <li><strong>IEEE Xplore:</strong> <a href="https://ieeexplore.ieee.org/document/10557532" target="_blank" rel="noopener noreferrer">ieeexplore.ieee.org/document/10557532</a></li>
</ul>
`,
  },
  {
    slug: 'project-easy-english',
    title: 'Easy-English & 数学建模获奖项目集',
    titleEn: 'Easy-English Web App & Mathematical Modeling Awards',
    date: '2024-03-15',
    readingMinutes: 4,
    categories: ['papers'],
    originalCategories: ['论文-项目介绍'],
    cover: null,
    excerpt: '个人独立开发的英语学习网站项目 Easy-English，以及全国大学生数学建模省一等奖、亚太地区数学建模国一等奖回顾。',
    excerptEn: 'Personal English-learning web platform Easy-English alongside First Prize mathematical modeling projects.',
    content: `
<h2>代表性项目与竞赛 / Featured Projects &amp; Competitions</h2>
<ul>
  <li><strong>Easy-English:</strong> 面向自主学习者的轻量英语学习 Web 应用，整合词汇积累、阅读与练习流程。</li>
  <li><strong>Asia and Pacific Mathematical Contest in Modeling (APMCM):</strong> First Prize (National / 国家级一等奖)</li>
  <li><strong>National College Students Mathematical Contest in Modeling (CUMCM):</strong> First Prize (Provincial / 省级一等奖)</li>
</ul>
`,
  },
];
