import type { MetadataRoute } from 'next';
import { allowIndexing, pageUrl } from '@/lib/site';

export const dynamic = 'force-static';
export default function robots(): MetadataRoute.Robots {
  return allowIndexing
    ? { rules: { userAgent: '*', allow: '/' }, sitemap: pageUrl('/sitemap.xml') }
    : { rules: { userAgent: '*', disallow: '/' } };
}
