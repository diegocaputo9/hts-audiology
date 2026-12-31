import type { MetadataRoute } from 'next';
import { allowIndexing, alternates, publicPaths } from '@/lib/site';

export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  return allowIndexing ? publicPaths.flatMap(path => (['en', 'es'] as const).map(language => {
    const { canonical, languages } = alternates(path, language);
    return { url: canonical, alternates: { languages } };
  })) : [];
}
