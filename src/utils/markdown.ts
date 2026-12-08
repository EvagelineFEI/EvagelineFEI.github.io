import { marked } from 'marked';
import katex from 'katex';
import hljs from 'highlight.js/lib/core';
import python from 'highlight.js/lib/languages/python';
import cpp from 'highlight.js/lib/languages/cpp';
import c from 'highlight.js/lib/languages/c';
import sql from 'highlight.js/lib/languages/sql';
import java from 'highlight.js/lib/languages/java';
import bash from 'highlight.js/lib/languages/bash';
import javascript from 'highlight.js/lib/languages/javascript';
import typescript from 'highlight.js/lib/languages/typescript';
import json from 'highlight.js/lib/languages/json';
import yaml from 'highlight.js/lib/languages/yaml';
import markdown from 'highlight.js/lib/languages/markdown';
import css from 'highlight.js/lib/languages/css';
import xml from 'highlight.js/lib/languages/xml';
import { assetUrl } from './assetUrl';

hljs.registerLanguage('python', python);
hljs.registerLanguage('py', python);
hljs.registerLanguage('cpp', cpp);
hljs.registerLanguage('c++', cpp);
hljs.registerLanguage('c', c);
hljs.registerLanguage('sql', sql);
hljs.registerLanguage('java', java);
hljs.registerLanguage('bash', bash);
hljs.registerLanguage('sh', bash);
hljs.registerLanguage('shell', bash);
hljs.registerLanguage('javascript', javascript);
hljs.registerLanguage('js', javascript);
hljs.registerLanguage('typescript', typescript);
hljs.registerLanguage('ts', typescript);
hljs.registerLanguage('json', json);
hljs.registerLanguage('yaml', yaml);
hljs.registerLanguage('yml', yaml);
hljs.registerLanguage('markdown', markdown);
hljs.registerLanguage('md', markdown);
hljs.registerLanguage('css', css);
hljs.registerLanguage('html', xml);
hljs.registerLanguage('xml', xml);

export interface TocHeading {
  id: string;
  text: string;
  level: number;
}

marked.setOptions({
  gfm: true,
  breaks: false,
});

function renderMathInHtml(html: string): string {
  // Split out tags, <pre>, <code> so we only render LaTeX in text segments
  const parts = html.split(/(<pre[\s\S]*?<\/pre>|<code[\s\S]*?<\/code>|<script[\s\S]*?<\/script>|<[^>]+>)/gi);

  return parts
    .map((part) => {
      if (part.startsWith('<')) return part;
      let out = part;

      // Display math: $$...$$ and \[...\]
      out = out.replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => {
        try {
          return katex.renderToString(tex.trim(), { displayMode: true, throwOnError: false, strict: false });
        } catch {
          return `$$${tex}$$`;
        }
      });
      out = out.replace(/\\\[([\s\S]+?)\\\]/g, (_, tex) => {
        try {
          return katex.renderToString(tex.trim(), { displayMode: true, throwOnError: false, strict: false });
        } catch {
          return `\\[${tex}\\]`;
        }
      });

      // Inline math: $...$ and \(...\)
      out = out.replace(/(^|[^\\$])\$([^\n$]+?)\$/g, (full, prefix, tex) => {
        // Avoid matching currency like "$100" when followed by space or pure digits without math operators
        const trimmed = tex.trim();
        if (!trimmed || /^\d+([.,]\d+)?$/.test(trimmed)) return full;
        try {
          return `${prefix}${katex.renderToString(trimmed, { displayMode: false, throwOnError: false, strict: false })}`;
        } catch {
          return full;
        }
      });
      out = out.replace(/\\\((.+?)\\\)/g, (_, tex) => {
        try {
          return katex.renderToString(tex.trim(), { displayMode: false, throwOnError: false, strict: false });
        } catch {
          return `\\(${tex}\\)`;
        }
      });

      return out;
    })
    .join('');
}

export function renderArticleContent(
  rawContent: string,
  postSlug?: string
): { html: string; headings: TocHeading[] } {
  const parsed = marked.parse(rawContent, { async: false }) as string;

  // Resolve both per-post relative "./filename" -> "images/posts/<slug>/filename"
  // and explicit "images/..." / "upload/..." paths relative to Vite BASE_URL
  const withResolvedAssets = parsed.replace(
    /(src|href)=["'](\.\/[^"']+|\/?(?:images|upload)\/[^"']+)["']/gi,
    (_, attr, rawPath: string) => {
      if (rawPath.startsWith('./') && postSlug) {
        return `${attr}="${assetUrl(`images/posts/${postSlug}/${rawPath.slice(2)}`)}"`;
      }
      return `${attr}="${assetUrl(rawPath)}"`;
    }
  );

  // Render KaTeX formulas
  const withMath = renderMathInHtml(withResolvedAssets);

  // Use browser DOMParser to safely add heading IDs, extract TOC, and highlight code blocks
  if (typeof window === 'undefined' || typeof DOMParser === 'undefined') {
    return { html: withMath, headings: [] };
  }

  const doc = new DOMParser().parseFromString(withMath, 'text/html');
  const headings: TocHeading[] = [];
  const usedIds = new Set<string>();

  doc.querySelectorAll('h1, h2, h3').forEach((el, idx) => {
    const text = (el.textContent || '').trim();
    if (!text) return;
    let id =
      el.getAttribute('id') ||
      text
        .toLowerCase()
        .replace(/[^\w\u4e00-\u9fa5-]+/g, '-')
        .replace(/^-+|-+$/g, '') ||
      `section-${idx + 1}`;
    if (usedIds.has(id)) {
      id = `${id}-${idx + 1}`;
    }
    usedIds.add(id);
    el.setAttribute('id', id);
    headings.push({
      id,
      text,
      level: Number(el.tagName.slice(1)),
    });
  });

  // Syntax highlight <pre><code> blocks
  doc.querySelectorAll('pre code').forEach((block) => {
    try {
      hljs.highlightElement(block as HTMLElement);
    } catch {
      // ignore highlight errors
    }
  });

  // External links open in new tab cleanly
  doc.querySelectorAll('a[href]').forEach((a) => {
    const href = a.getAttribute('href') || '';
    if (/^https?:\/\//i.test(href)) {
      a.setAttribute('target', '_blank');
      a.setAttribute('rel', 'noopener noreferrer');
    }
  });

  // Add lazy loading and zoomable class to images
  doc.querySelectorAll('img').forEach((img) => {
    img.setAttribute('loading', 'lazy');
    img.classList.add('article-zoomable-img');
  });

  return {
    html: doc.body.innerHTML,
    headings,
  };
}
