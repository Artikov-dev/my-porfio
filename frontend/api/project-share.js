import { API_URL, LANGS, SITE_URL, UUID_PATTERN, fetchJson, fetchShell, injectMeta, pick, summarize } from './_shared.js';

// /projects/<id> is rewritten here (vercel.json), like /blogs?post=<id> → blog-share.js:
// link previews get the project's own title / description / image; the React app loads as usual.

export const buildProjectPage = async ({ host, projectId, lang, fetchImpl = fetch }) => {
  const shell = await fetchShell(host, fetchImpl);

  if (!UUID_PATTERN.test(projectId || '')) return shell; // built-in sample projects aren't in the API

  const body = await fetchJson(`${API_URL}/projects/${projectId}`, 3500, fetchImpl);
  const project = body?.data;
  if (!project?.title) return shell;

  const language = LANGS.includes(lang) ? lang : 'en';
  return injectMeta(shell, {
    title: `${pick(project.title, language)} | Roma Artikov`,
    description: summarize(pick(project.description, language) || pick(project.content, language)),
    image: project.image_url || `${SITE_URL}/og_banner.jpg`,
    url: `${SITE_URL}/projects/${encodeURIComponent(projectId)}`,
    type: 'website',
  });
};

export default async function handler(req, res) {
  const host = req.headers['x-forwarded-host'] || req.headers.host;
  const id = String(req.query.id || '');
  try {
    const html = await buildProjectPage({ host, projectId: id, lang: String(req.query.lang || 'en') });
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 'public, s-maxage=600, stale-while-revalidate=86400');
    res.status(200).send(html);
  } catch {
    // Never break the page: fall back to the plain SPA (`np=1` skips this function, so no loop)
    res.setHeader('Cache-Control', 'no-store');
    res.redirect(302, `/projects/${encodeURIComponent(id)}?np=1`);
  }
}
