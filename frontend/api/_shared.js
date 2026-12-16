// Helpers for the Vercel functions in this folder (files starting with "_" are not routes).

export const SITE_URL = 'https://artikov.dev';

// Same variable the frontend build uses; Vercel exposes project env vars to functions too
export const API_URL = (process.env.VITE_API_URL || 'http://localhost:5000/api').replace(/\/$/, '');

// The backend may be asleep (Render cold start). Crawlers give up after a few seconds,
// so never wait long: on timeout the caller falls back to the generic page.
export const fetchJson = async (url, timeoutMs = 3500, fetchImpl = fetch) => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetchImpl(url, { signal: controller.signal });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
};

export const escapeHtml = (value) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

export const escapeXml = escapeHtml;

export const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export const LANGS = ['en', 'uz', 'ru'];

export const pick = (localized, lang) =>
  (localized && (localized[lang] || localized.en || Object.values(localized)[0])) || '';

// First ~160 characters of the Markdown body as plain text
export const summarize = (markdown) =>
  String(markdown || '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[#*_`>\-[\]()]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 160);

const setMeta = (html, attr, key, value) => {
  const pattern = new RegExp(`(<meta[^>]*${attr}="${key}"[^>]*content=")[^"]*(")`, 'i');
  return html.replace(pattern, `$1${escapeHtml(value)}$2`);
};

// Serve the SPA shell with a page's own title / description / image, so link previews
// (Telegram, LinkedIn, X… which don't run JavaScript) show that page instead of the home page
export const injectMeta = (html, { title, description, image, url, type = 'article' }) => {
  let out = html.replace(/<title>[^<]*<\/title>/i, `<title>${escapeHtml(title)}</title>`);
  out = out.replace(/(<link[^>]*rel="canonical"[^>]*href=")[^"]*(")/i, `$1${escapeHtml(url)}$2`);
  out = setMeta(out, 'name', 'description', description);
  for (const [attr, prefix] of [['property', 'og'], ['name', 'twitter']]) {
    out = setMeta(out, attr, `${prefix}:title`, title);
    out = setMeta(out, attr, `${prefix}:description`, description);
    out = setMeta(out, attr, `${prefix}:image`, image);
    out = setMeta(out, attr, `${prefix}:url`, url);
  }
  out = setMeta(out, 'property', 'og:type', type);
  return out;
};

export const fetchShell = async (host, fetchImpl = fetch) => (await fetchImpl(`https://${host}/index.html`)).text();
