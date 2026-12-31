import { publicAsset } from '@/lib/public-asset';

import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import { motionTiming } from '@/lib/motion';
import { allowIndexing, homeDescription, pageUrl, shareCard } from '@/lib/site';
import { clinic, nearbyTowns } from '@/lib/clinic';
import { homeTitle } from '@/lib/page-names';
import '@fontsource-variable/manrope';
import './globals.css';
import { LanguageProvider, T } from '@/components/language';
import { Header, Footer, SiteMotion } from '@/components/site-shell';

export const metadata: Metadata = {
  metadataBase: new URL(pageUrl('/')),
  title: { default: homeTitle.en, template: '%s | Hearing & Tinnitus Solutions' },
  description: homeDescription,
  robots: { index: allowIndexing, follow: allowIndexing },
  // Public proof of ownership for Bing Webmaster Tools. Removing it disconnects the site there.
  verification: { other: { 'msvalidate.01': '45FDB09EDAC0E3F78EDC5A4164326DC9' } },
  icons: { icon: publicAsset('/icon.png'), apple: publicAsset('/apple-touch-icon.png') },
  ...shareCard('Hearing & Tinnitus Solutions'),
};

/** The name search engines show above each result. */
const siteData = { '@context': 'https://schema.org', '@type': 'WebSite', '@id': pageUrl('/#website'), name: clinic.name, alternateName: ['HTS Audiology', 'htsaudiology.com'], url: pageUrl('/'), inLanguage: ['en', 'es'], publisher: { '@id': pageUrl('/#clinic') } };

/** Clinic facts for search engines, taken from the same details the pages show. */
const clinicData = {
  '@context': 'https://schema.org', '@type': 'MedicalClinic', '@id': pageUrl('/#clinic'),
  name: clinic.name, alternateName: 'Hurst Hearing', url: pageUrl('/'), telephone: '+1-970-444-2314', email: clinic.email,
  image: pageUrl('/images/hts-melton-share-v2.png'), logo: pageUrl('/images/logo.webp'),
  address: { '@type': 'PostalAddress', streetAddress: clinic.address, addressLocality: 'Pagosa Springs', addressRegion: 'CO', postalCode: '81147', addressCountry: 'US' },
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], opens: '08:30', closes: '12:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], opens: '13:00', closes: '16:30' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Friday', opens: '08:00', closes: '12:00' },
  ],
  hasMap: 'https://www.google.com/maps/search/?api=1&query=2343A+Eagle+Drive+Pagosa+Springs+CO+81147',
  areaServed: ['Pagosa Springs', ...nearbyTowns],
  availableService: [
    ['MedicalTest', 'Hearing evaluation', '/hearing/'], ['MedicalProcedure', 'Hearing aid fitting and repair', '/hearing-aids/'], ['MedicalProcedure', 'Earwax removal', '/earwax-removal/'],
    ['MedicalTherapy', 'Tinnitus treatment', '/tinnitus/'], ['MedicalTherapy', 'Lenire tinnitus treatment', '/tinnitus/'], ['MedicalProcedure', 'Custom hearing protection', '/hearing/'],
  ].map(([type, name, path]) => ({ '@type': type, name, url: pageUrl(path) })),
  // Only what the Our people page already says about him.
  employee: {
    '@type': 'Person', '@id': pageUrl('/about/#robert-melton'), name: 'Dr. Robert Melton', honorificSuffix: 'AuD', jobTitle: 'Doctor of Audiology',
    url: pageUrl('/about/'), image: pageUrl('/images/robert-melton-cutout.webp'), worksFor: { '@id': pageUrl('/#clinic') },
    alumniOf: [{ '@type': 'CollegeOrUniversity', name: 'Auburn University' }, { '@type': 'CollegeOrUniversity', name: 'University of Mississippi' }],
    hasCredential: { '@type': 'EducationalOccupationalCredential', credentialCategory: 'certificate', name: 'Certificate in Tinnitus Management', recognizedBy: { '@type': 'Organization', name: 'American Board of Audiology' } },
  },
  sameAs: [clinic.socials.facebook, clinic.socials.instagram, clinic.googleBusiness],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning style={{ '--press-duration': `${motionTiming.press * 1000}ms`, '--reveal-duration': `${motionTiming.reveal * 1000}ms`, '--scene-duration': `${motionTiming.scene * 1000}ms` } as CSSProperties}><body><noscript><style>{`.motion-heading-ink,.heading-follow,.provider-copy.heading-sequence>:not(.motion-heading){animation:none!important;opacity:1!important;transform:none!important;clip-path:none!important}`}</style></noscript><LanguageProvider><SiteMotion><a href="#main" className="skip-link"><T>Skip to content</T></a><Header /><main id="main">{children}</main><Footer /></SiteMotion></LanguageProvider><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([siteData, clinicData]).replace(/</g, '\\u003c') }} /></body></html>;
}
