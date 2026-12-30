/**
 * Where this build will be served. Defaults to the GitHub review site.
 * NEXT_PUBLIC_SITE_URL: full address without a trailing slash, e.g. https://htsaudiology.com
 * ALLOW_INDEXING: "true" only for the approved live site. Everything else stays hidden from search.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || `https://diegocaputo9.github.io${basePath || '/hts-audiology'}`).replace(/\/$/, '');
export const allowIndexing = process.env.ALLOW_INDEXING === 'true';
export const pageUrl = (path = '/') => `${siteUrl}${path}`;
/** Pages worth listing in search results. */
export const publicPaths = ['/', '/about/', '/hearing/', '/tinnitus/', '/cognition/', '/services/', '/resources/', '/contact/', '/book/', '/assessment/', '/privacy/', '/terms-and-conditions/', '/accessibility/'];

/** What a shared link shows in a text message or social post. Each page describes itself; the picture is shared. */
const shareImage = { url: pageUrl('/images/hts-melton-share-v2.png'), width: 1200, height: 630, type: 'image/png', alt: 'Dr. Robert Melton on a light background with Hearing & Tinnitus Solutions' };
export function shareCard(title: string, description = 'Personal hearing and tinnitus care in Pagosa Springs, Colorado.', path = '/') {
  const full = path === '/' ? title : `${title} | Hearing & Tinnitus Solutions`;
  return {
    openGraph: { title: full, description, siteName: 'Hearing & Tinnitus Solutions', url: pageUrl(path), images: [shareImage], type: 'website' as const },
    twitter: { card: 'summary_large_image' as const, title: full, description, images: [shareImage.url] },
  };
}
