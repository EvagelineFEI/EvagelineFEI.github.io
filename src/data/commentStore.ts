import { CommentKind, GuestbookMessage, HISTORICAL_MESSAGES } from './comments';

const LOCAL_STORAGE_KEY = 'yufei_linen_blog_guestbook_v1';

// Optional free Supabase cloud sync (set VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY in GitHub Secrets)
const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL as string | undefined)
  ?.trim()
  .replace(/\/+$/, '')
  .replace(/\/rest\/v1$/i, '');
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isCloudSyncEnabled = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

function buildSupabaseHeaders(extra?: Record<string, string>): Record<string, string> {
  const headers: Record<string, string> = {
    apikey: SUPABASE_ANON_KEY!,
    ...extra,
  };
  // Legacy JWT anon keys (eyJ...) accept Authorization Bearer; new sb_publishable_ keys authenticate via apikey header
  if (SUPABASE_ANON_KEY && !SUPABASE_ANON_KEY.startsWith('sb_publishable_')) {
    headers.Authorization = `Bearer ${SUPABASE_ANON_KEY}`;
  }
  return headers;
}

function readLocalMessages(): GuestbookMessage[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as GuestbookMessage[]) : [];
  } catch {
    return [];
  }
}

function saveLocalMessages(items: GuestbookMessage[]) {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // ignore quota errors
  }
}

function mergeAndSort(lists: GuestbookMessage[][]): GuestbookMessage[] {
  const byId = new Map<string, GuestbookMessage>();
  for (const list of lists) {
    for (const item of list) {
      if (item && item.id) {
        byId.set(item.id, item);
      }
    }
  }
  return Array.from(byId.values()).sort((a, b) =>
    a.createdAt < b.createdAt ? 1 : a.createdAt > b.createdAt ? -1 : 0
  );
}

/** Synchronous snapshot of historical (+ local when offline-only) messages for instant render */
export function getInitialMessages(): GuestbookMessage[] {
  if (isCloudSyncEnabled) {
    return mergeAndSort([HISTORICAL_MESSAGES]);
  }
  return mergeAndSort([HISTORICAL_MESSAGES, readLocalMessages()]);
}

/** Async load combining historical, local, and optional Supabase cloud records */
export async function loadAllMessages(): Promise<GuestbookMessage[]> {
  const local = readLocalMessages();
  if (!isCloudSyncEnabled) {
    return mergeAndSort([HISTORICAL_MESSAGES, local]);
  }

  try {
    const resp = await fetch(
      `${SUPABASE_URL}/rest/v1/guestbook_messages?select=*&order=created_at.desc`,
      {
        headers: buildSupabaseHeaders(),
      }
    );
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const rows = (await resp.json()) as Array<{
      id: string;
      kind: CommentKind;
      post_slug?: string | null;
      author?: string | null;
      contact?: string | null;
      content: string;
      created_at: string;
    }>;

    const remote: GuestbookMessage[] = rows.map((r) => ({
      id: r.id,
      kind: r.kind === 'article' ? 'article' : 'random',
      postSlug: r.post_slug || undefined,
      author: r.author || '匿名旅人',
      contact: r.contact || undefined,
      content: r.content,
      createdAt: r.created_at,
      replies: [],
    }));
    // Cloud is the source of truth when online so deleting a row in Supabase immediately hides it everywhere
    return mergeAndSort([HISTORICAL_MESSAGES, remote]);
  } catch {
    return mergeAndSort([HISTORICAL_MESSAGES, local]);
  }
}

export interface NewMessageInput {
  kind: CommentKind;
  postSlug?: string;
  author?: string;
  contact?: string;
  content: string;
}

export async function addGuestbookMessage(input: NewMessageInput): Promise<{
  message: GuestbookMessage;
  syncedToCloud: boolean;
}> {
  const nowIso = new Date().toISOString();
  const id = `bottle-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

  const message: GuestbookMessage = {
    id,
    kind: input.kind,
    postSlug: input.kind === 'article' ? input.postSlug : undefined,
    author: input.author?.trim() || '匿名旅人',
    contact: input.contact?.trim() || undefined,
    content: input.content.trim(),
    createdAt: nowIso,
    replies: [],
  };

  // If Supabase cloud backend is configured, publish globally for all visitors
  let syncedToCloud = false;
  if (isCloudSyncEnabled) {
    try {
      const resp = await fetch(`${SUPABASE_URL}/rest/v1/guestbook_messages`, {
        method: 'POST',
        headers: buildSupabaseHeaders({
          'Content-Type': 'application/json',
          Prefer: 'return=minimal',
        }),
        body: JSON.stringify({
          id: message.id,
          kind: message.kind,
          post_slug: message.postSlug ?? null,
          author: message.author,
          contact: message.contact ?? null,
          content: message.content,
          created_at: message.createdAt,
        }),
      });
      if (resp.ok) syncedToCloud = true;
    } catch {
      syncedToCloud = false;
    }
  }

  // Only persist into browser localStorage when cloud sync is disabled or offline
  if (!syncedToCloud) {
    const local = readLocalMessages();
    saveLocalMessages([message, ...local]);
  }

  return { message, syncedToCloud };
}

export function formatCommentDate(iso: string, lang: 'zh' | 'en'): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso.slice(0, 10);
  const y = d.getFullYear();
  const m = d.getMonth() + 1;
  const day = d.getDate();
  if (lang === 'zh') {
    return `${y}年${m}月${day}日`;
  }
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${months[m - 1]} ${String(day).padStart(2, '0')}, ${y}`;
}
