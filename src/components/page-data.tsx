import { pageNames } from '@/lib/page-names';
import { pageUrl } from '@/lib/site';
import { translateText, type Language } from '@/lib/i18n/translate';

/** Tells search engines what a page is, its language and where it sits in the site. Visitors never see it. */
export function PageData({ slug, language = 'en' }: { slug: string; language?: Language }) {
  if (!pageNames[slug]) return null;
  const home = pageUrl(language === 'es' ? '/es/' : '/');
  const url = `${home}${slug}/`;
  const name = translateText(pageNames[slug], language);
  const data = {
    '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${url}#page`, url, name, inLanguage: language,
    isPartOf: { '@id': pageUrl('/#website') }, about: { '@id': pageUrl('/#clinic') },
    breadcrumb: { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: translateText('Home', language), item: home },
      { '@type': 'ListItem', position: 2, name, item: url },
    ] },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}
