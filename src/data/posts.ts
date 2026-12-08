import { CategorySlug } from './categories';
import { PAPER_PROJECT_POSTS } from './papers';

export interface BlogPost {
  slug: string;
  title: string;
  titleEn: string;
  date: string;
  readingMinutes: number;
  categories: CategorySlug[];
  originalCategories: string[];
  cover: string | null;
  excerpt: string;
  excerptEn: string;
  content: string;
}

function parseFrontmatter(raw: string): { data: Record<string, unknown>; content: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) {
    return { data: {}, content: raw };
  }
  const yamlBlock = match[1];
  const content = match[2].trim();
  const data: Record<string, unknown> = {};

  for (const line of yamlBlock.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const colonIdx = trimmed.indexOf(':');
    if (colonIdx === -1) continue;
    const key = trimmed.slice(0, colonIdx).trim();
    const valStr = trimmed.slice(colonIdx + 1).trim();

    if (valStr === 'null' || valStr === '~' || valStr === '') {
      data[key] = null;
    } else if (valStr.startsWith('[') && valStr.endsWith(']')) {
      try {
        data[key] = JSON.parse(valStr);
      } catch {
        data[key] = valStr
          .slice(1, -1)
          .split(',')
          .map((s) => s.trim().replace(/^["']|["']$/g, ''))
          .filter(Boolean);
      }
    } else if (valStr.startsWith('"') && valStr.endsWith('"')) {
      try {
        data[key] = JSON.parse(valStr);
      } catch {
        data[key] = valStr.slice(1, -1);
      }
    } else if (/^\d+$/.test(valStr)) {
      data[key] = Number(valStr);
    } else {
      data[key] = valStr;
    }
  }

  return { data, content };
}

const rawModules = import.meta.glob('../content/posts/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const ALL_POSTS: BlogPost[] = Object.entries(rawModules)
  .map(([filePath, raw]) => {
    const fallbackSlug = filePath.split('/').pop()?.replace(/\.md$/, '') || 'post';
    const { data, content } = parseFrontmatter(raw);
    const categories = Array.isArray(data.categories)
      ? (data.categories as CategorySlug[])
      : (['tech'] as CategorySlug[]);

    const resolvedSlug = String(data.slug || fallbackSlug);
    const rawCover = data.cover ? String(data.cover) : null;
    const resolvedCover = rawCover
      ? rawCover.startsWith('./')
        ? `images/posts/${resolvedSlug}/${rawCover.slice(2)}`
        : rawCover
      : null;

    return {
      slug: resolvedSlug,
      title: String(data.title || fallbackSlug),
      titleEn: String(data.titleEn || data.title || fallbackSlug),
      date: String(data.date || '2024-01-01'),
      readingMinutes: Number(data.readingMinutes || 5),
      categories,
      originalCategories: Array.isArray(data.originalCategories)
        ? (data.originalCategories as string[])
        : [],
      cover: resolvedCover,
      excerpt: String(data.excerpt || ''),
      excerptEn: String(data.excerptEn || data.excerpt || ''),
      content,
    };
  })
  .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));

export function getAllPosts(): BlogPost[] {
  return ALL_POSTS;
}

export function getPostsByCategory(category: CategorySlug): BlogPost[] {
  if (category === 'papers') return PAPER_PROJECT_POSTS;
  return ALL_POSTS.filter((p) => p.categories.includes(category));
}

export function getPostBySlug(slug: string | undefined): BlogPost | undefined {
  if (!slug) return undefined;
  return ALL_POSTS.find((p) => p.slug === slug) || PAPER_PROJECT_POSTS.find((p) => p.slug === slug);
}

export function formatPostDate(iso: string, lang: 'zh' | 'en'): string {
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  if (lang === 'zh') {
    return `${y}年${m}月${d}日`;
  }
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${months[m - 1] || 'Jan'} ${String(d).padStart(2, '0')}, ${y}`;
}
