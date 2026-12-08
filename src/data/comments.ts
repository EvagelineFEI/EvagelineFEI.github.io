export type CommentKind = 'article' | 'random';

export interface CommentReply {
  id: string;
  author: string;
  createdAt: string;
  content: string;
  isOwner?: boolean;
}

export interface GuestbookMessage {
  id: string;
  kind: CommentKind;
  /** Linked article slug when kind === 'article' */
  postSlug?: string;
  author: string;
  contact?: string;
  createdAt: string;
  content: string;
  replies?: CommentReply[];
  /** Indicates migrated from the legacy Halo blog */
  migrated?: boolean;
}

/**
 * Historical comments faithfully migrated from fei.host.sophylee.top (Halo 2)
 * plus a warm welcome bottle from Yufei for the Random Guestbook section.
 */
export const HISTORICAL_MESSAGES: GuestbookMessage[] = [
  {
    id: 'welcome-bottle-yufei',
    kind: 'random',
    author: 'Yufei Li · 俞菲',
    createdAt: '2026-12-08T04:00:00Z',
    content:
      '欢迎来到亚麻手札的漂流瓶角落！无论是读完某篇文章后闪过的一点共鸣、想分享的一首歌，还是某个黄昏路过时的只言片语，都可以折进一只漂流瓶留在这里。',
    replies: [],
  },
  {
    id: 'halo-41455e51-6514-4d41-a5ca-2466b814f523',
    kind: 'article',
    postSlug: 'ben-ke-bi-ye-lun-wen-zhi-xie-wan-zheng-ban',
    author: 'icy',
    createdAt: '2026-05-05T15:29:49Z',
    content: '给菲菲姐点赞',
    replies: [],
    migrated: true,
  },
  {
    id: 'halo-0a3b69d9-5b69-4d91-baff-0d5315e41c6b',
    kind: 'article',
    postSlug: 'ppo-grpo-shu-xue-he-dai-ma-jiao-du-de-xue-xi',
    author: 'Yufei Li',
    createdAt: '2025-03-27T04:13:18Z',
    content: '好吧，日益觉知，哈喽就是部署方便一些，但是它写的博客真的有点丑',
    replies: [],
    migrated: true,
  },
  {
    id: 'halo-7956895e-76b9-498d-97f8-ea67d8c71c8b',
    kind: 'article',
    postSlug: '1733206989769',
    author: 'zelong',
    createdAt: '2024-12-04T09:15:42Z',
    content:
      '挺有启发的，上一次听你们组讲贝叶斯优化的流程，然后我一直在做调度的事情，之前的种种策略其实都是在手动决策，然后前两天就是在思考自动决策，自动调优的过程，很自然就想到了强化学习的方案，然后进一步思考，就是感觉LLM这一系列的事情其实都是在做决策这件事，训练不过是在压缩世界特征，没有涌现之前就像知识库，是在利用知识，之后为了更有创造力，等等tree-base的生成方法，都是在手动探索，再后来到现在的思维链更趋近于探索……或许什么时候找到利用和探索的平衡过程，maybe就是AIGC的模型了……',
    replies: [
      {
        id: 'halo-reply-7e5ae11a',
        author: 'Yufei Li',
        createdAt: '2024-12-04T09:18:32Z',
        content: 'Thanks 泽龙的高质量评论',
        isOwner: true,
      },
    ],
    migrated: true,
  },
  {
    id: 'halo-cbcb8670-b20e-4774-a3fe-799ef98f78a2',
    kind: 'article',
    postSlug: '1733206989769',
    author: 'zelong',
    createdAt: '2024-12-04T09:14:44Z',
    content: 'nihaonihao',
    replies: [],
    migrated: true,
  },
  {
    id: 'halo-824687b0-8605-4066-8f7f-7cd3317f3776',
    kind: 'article',
    postSlug: '1733206989769',
    author: 'bb',
    createdAt: '2024-12-04T09:12:51Z',
    content: 'good!',
    replies: [],
    migrated: true,
  },
  {
    id: 'halo-dadad1bb-1c10-46cb-a1e6-d60db35a8437',
    kind: 'article',
    postSlug: '1733206989769',
    author: 'bb',
    createdAt: '2024-12-04T09:12:05Z',
    content: 'aaa',
    replies: [],
    migrated: true,
  },
  {
    id: 'halo-c693e152-f267-4c1a-a458-f6fd315ab5eb',
    kind: 'article',
    postSlug: '1733206989769',
    author: 'Yufei Li',
    createdAt: '2024-12-04T09:08:21Z',
    content: '啊啊啊啊',
    replies: [
      {
        id: 'halo-reply-bd3c1ba7',
        author: 'Yufei Li',
        createdAt: '2024-12-04T09:08:52Z',
        content: '现在应该允许非注册用户评论了吧',
        isOwner: true,
      },
    ],
    migrated: true,
  },
];
