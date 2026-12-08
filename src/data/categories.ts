export type CategorySlug = 'tech' | 'philosophy' | 'life' | 'papers';
export type BotanicalShape = 'leaf' | 'ginkgo' | 'flower' | 'bouquet';

export interface CategoryMeta {
  slug: CategorySlug;
  nameZh: string;
  nameEn: string;
  subtitleZh: string;
  subtitleEn: string;
  shape: BotanicalShape;
  shapeLabelZh: string;
  shapeLabelEn: string;
  accent: string;
  accentDeep: string;
  accentSoft: string;
  leafToneLight: string;
  leafToneDark: string;
  veinColor: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: 'tech',
    nameZh: '技术库存',
    nameEn: 'Tech Inventory',
    subtitleZh: '大模型、神经网络数据库、强化学习与系统实现的沉淀笔记',
    subtitleEn: 'Deep notes on LLMs, neural databases, reinforcement learning, and systems.',
    shape: 'leaf',
    shapeLabelZh: '叶片排布',
    shapeLabelEn: 'Leaf Frond',
    accent: '#3F6B4C',
    accentDeep: '#264631',
    accentSoft: 'rgba(63, 107, 76, 0.13)',
    leafToneLight: '#739A74',
    leafToneDark: '#3A6347',
    veinColor: '#DFECD9',
  },
  {
    slug: 'philosophy',
    nameZh: '学不完的哲理',
    nameEn: 'Endless Philosophy',
    subtitleZh: '算法背后的本质线索，以及关于信息、智能与文明的思考',
    subtitleEn: 'Underlying threads across algorithms, intelligence, knowledge, and human thought.',
    shape: 'ginkgo',
    shapeLabelZh: '银杏叶簇',
    shapeLabelEn: 'Ginkgo Fan',
    accent: '#9A7B36',
    accentDeep: '#6B531D',
    accentSoft: 'rgba(154, 123, 54, 0.14)',
    leafToneLight: '#C5AA5D',
    leafToneDark: '#8E7533',
    veinColor: '#F5EBD0',
  },
  {
    slug: 'life',
    nameZh: '生活与诗',
    nameEn: 'Life & Poetry',
    subtitleZh: '夜雨、路灯、小诗、致谢与人间温柔片段的收藏册',
    subtitleEn: 'Evening rain, streetlamps, little poems, gratitude, and quiet moments of life.',
    shape: 'flower',
    shapeLabelZh: '盛开花朵',
    shapeLabelEn: 'Blooming Blossom',
    accent: '#A9665B',
    accentDeep: '#764139',
    accentSoft: 'rgba(169, 102, 91, 0.13)',
    leafToneLight: '#C98A7E',
    leafToneDark: '#9A5B50',
    veinColor: '#F8E7E3',
  },
  {
    slug: 'papers',
    nameZh: '论文-项目介绍',
    nameEn: 'Papers & Projects',
    subtitleZh: '学术发表论文、基准数据集与代表性开源研究项目的精选名录',
    subtitleEn: 'Selected academic publications, research benchmarks, demos, and featured projects.',
    shape: 'bouquet',
    shapeLabelZh: '繁花锦簇',
    shapeLabelEn: 'Botanical Bouquet',
    accent: '#547362',
    accentDeep: '#334C3E',
    accentSoft: 'rgba(84, 115, 98, 0.13)',
    leafToneLight: '#85A38F',
    leafToneDark: '#4D6D5B',
    veinColor: '#E5EFE8',
  },
];

export function getCategoryMeta(slug: string | undefined): CategoryMeta {
  if (slug === 'all') return CATEGORIES[3];
  return CATEGORIES.find((c) => c.slug === slug) || CATEGORIES[0];
}
