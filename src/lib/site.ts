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
