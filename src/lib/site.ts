/**
 * Where this build will be served. Defaults to the GitHub review site.
 * NEXT_PUBLIC_SITE_URL: full address without a trailing slash, e.g. https://htsaudiology.com
 * ALLOW_INDEXING: "true" only for the approved live site. Everything else stays hidden from search.
 */
import { translateText, type Language } from './i18n/translate';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || `https://diegocaputo9.github.io${basePath || '/hts-audiology'}`).replace(/\/$/, '');
export const allowIndexing = process.env.ALLOW_INDEXING === 'true';
export const pageUrl = (path = '/') => `${siteUrl}${path}`;
export const homeDescription = 'Personal hearing and tinnitus care with Dr. Robert Melton, AuD in Pagosa Springs, Colorado. Hearing evaluations, hearing aids, ear cleaning, and tinnitus management.';
/** Pages worth listing in search results. */
export const publicPaths = ['/', '/about/', '/hearing/', '/tinnitus/', '/cognition/', '/services/', '/hearing-aids/', '/earwax-removal/', '/resources/', '/contact/', '/book/', '/assessment/', '/privacy/', '/terms-and-conditions/', '/accessibility/'];

/** Tells search engines that a page exists in both languages. */
export function alternates(path = '/', language: Language = 'en') {
  const languages = { en: pageUrl(path), es: pageUrl(`/es${path}`), 'x-default': pageUrl(path) };
  return { canonical: languages[language], languages };
}

/** What a shared link shows in a text message or social post. Each page describes itself; the picture is shared. */
const shareImage = { url: pageUrl('/images/hts-melton-share-v2.png'), width: 1200, height: 630, type: 'image/png', alt: 'Dr. Robert Melton on a light background with Hearing & Tinnitus Solutions' };
export function shareCard(title: string, description = 'Personal hearing and tinnitus care in Pagosa Springs, Colorado.', path = '/', language: Language = 'en') {
  title = translateText(title, language);
  description = translateText(description, language);
  const full = path === '/' ? title : `${title} | Hearing & Tinnitus Solutions`;
  return {
    openGraph: { title: full, description, siteName: 'Hearing & Tinnitus Solutions', url: pageUrl(language === 'es' ? `/es${path}` : path), locale: language === 'es' ? 'es_US' : 'en_US', images: [shareImage], type: 'website' as const },
    twitter: { card: 'summary_large_image' as const, title: full, description, images: [shareImage.url] },
  };
}
