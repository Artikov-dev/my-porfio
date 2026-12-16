import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { useI18n } from '@/contexts/I18nContext';

const SITE = 'https://artikov.dev';
const LANGS = ['en', 'uz', 'ru'] as const;
const LOCALES: Record<string, string> = { en: 'en_US', uz: 'uz_UZ', ru: 'ru_RU' };

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string[];
  ogImage?: string;
  ogImageAlt?: string;
  /** Path (+ query) identifying the page, e.g. "/blogs?post=<id>". Defaults to the current pathname. */
  path?: string;
  type?: 'website' | 'article' | 'profile';
  /** Keep the page out of search results (404s, missing items) */
  noindex?: boolean;
}

export const SEO = ({ title, description, keywords, ogImage, ogImageAlt, path, type = 'website', noindex = false }: SEOProps) => {
  const { language } = useI18n();
  const { pathname, search } = useLocation();

  // index.html ships static tags (data-rh) for crawlers that don't run JS. react-helmet-async v3
  // doesn't replace them, so every page had two canonicals (one pointing at "/") and duplicate
  // description / og:* tags. Once React renders its own, drop the static copies.
  useEffect(() => {
    document.head.querySelectorAll('[data-rh="true"]').forEach((el) => el.remove());
  }, []);

  const { data: seoSettings } = useQuery({
    queryKey: ['seoSettings'],
    queryFn: async () => {
      const res = await api.get('/seo');
      return res.data.data;
    },
    staleTime: 1000 * 60 * 60, // 1 hour
  });

  // The page's own URL. Blog posts live at /blogs?post=<id>, so the query matters there —
  // with only the pathname, every post declared /blogs as its canonical URL.
  const pagePath = path ?? (pathname === '/' ? '/' : pathname);
  const pageUrl = `${SITE}${pagePath}`;
  const withLang = (lang: string) => `${pageUrl}${pageUrl.includes('?') ? '&' : '?'}lang=${lang}`;
  // Each language version has its own URL (?lang=xx), so search engines can index all three
  const hasLangParam = new URLSearchParams(search).has('lang');
  const canonicalUrl = hasLangParam ? withLang(language) : pageUrl;

  const baseTitle = seoSettings?.title?.[language] || seoSettings?.title?.en || 'Roma Artikov | Portfolio';
  const baseDescription = seoSettings?.description?.[language] || seoSettings?.description?.en || 'Full Stack Engineer based in Uzbekistan';
  const baseKeywords = seoSettings?.keywords?.join(', ') || 'Roma Artikov, Full Stack, Developer, Uzbekistan';
  const baseOgImage = seoSettings?.og_image || `${SITE}/og_banner.jpg`;

  const finalTitle = title ? `${title} | ${baseTitle.split('|')[0].trim()}` : baseTitle;
  const finalDescription = (description || baseDescription).slice(0, 300);
  const finalKeywords = keywords ? keywords.join(', ') : baseKeywords;
  const finalOgImage = ogImage || baseOgImage;
  const finalImageAlt = ogImageAlt || finalTitle;

  return (
    <Helmet>
      <title>{finalTitle}</title>
      <meta name="description" content={finalDescription} />
      <meta name="keywords" content={finalKeywords} />
      {noindex && <meta name="robots" content="noindex, follow" />}

      {!noindex && <link rel="canonical" href={canonicalUrl} />}
      {!noindex &&
        LANGS.map((lang) => <link key={lang} rel="alternate" hrefLang={lang} href={withLang(lang)} />)}
      {!noindex && <link rel="alternate" hrefLang="x-default" href={pageUrl} />}

      {/* Open Graph */}
      <meta property="og:site_name" content="Roma Artikov" />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={finalTitle} />
      <meta property="og:description" content={finalDescription} />
      <meta property="og:image" content={finalOgImage} />
      <meta property="og:image:alt" content={finalImageAlt} />
      <meta property="og:locale" content={LOCALES[language]} />
      {LANGS.filter((lang) => lang !== language).map((lang) => (
        <meta key={lang} property="og:locale:alternate" content={LOCALES[lang]} />
      ))}

      {/* X / Twitter reads name="twitter:*" (it used to be property=, which X ignores) */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={finalTitle} />
      <meta name="twitter:description" content={finalDescription} />
      <meta name="twitter:image" content={finalOgImage} />
      <meta name="twitter:image:alt" content={finalImageAlt} />
    </Helmet>
  );
};
