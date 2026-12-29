import type { MetadataRoute } from 'next';
import { allowIndexing, pageUrl, publicPaths } from '@/lib/site';

export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  return allowIndexing ? publicPaths.map(path => ({ url: pageUrl(path) })) : [];
}
