import { publicAsset } from '@/lib/public-asset';

import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import { motionTiming } from '@/lib/motion';
import { allowIndexing, pageUrl, shareCard } from '@/lib/site';
import { clinic, nearbyTowns } from '@/lib/clinic';
import '@fontsource-variable/manrope';
import './globals.css';
import { LanguageProvider, T } from '@/components/language';
import { Header, Footer, SiteMotion } from '@/components/site-shell';

export const metadata: Metadata = {
  metadataBase: new URL(pageUrl('/')),
  title: { default: 'Hearing & Tinnitus Solutions | Dr. Robert Melton | Pagosa Springs', template: '%s | Hearing & Tinnitus Solutions' },
  description: 'Personal hearing and tinnitus care with Dr. Robert Melton, AuD in Pagosa Springs, Colorado. Hearing evaluations, hearing aids, ear cleaning, and tinnitus management.',
  robots: { index: allowIndexing, follow: allowIndexing },
  icons: { icon: publicAsset('/icon.png'), apple: publicAsset('/apple-touch-icon.png') },
  ...shareCard('Hearing & Tinnitus Solutions'),
};

/** Clinic facts for search engines, taken from the same details the pages show. */
const clinicData = {
  '@context': 'https://schema.org', '@type': 'MedicalBusiness', '@id': pageUrl('/#clinic'),
  name: clinic.name, url: pageUrl('/'), telephone: '+1-970-444-2314', email: clinic.email,
  image: pageUrl('/images/hts-melton-share-v2.png'), logo: pageUrl('/images/logo.webp'),
  address: { '@type': 'PostalAddress', streetAddress: clinic.address, addressLocality: 'Pagosa Springs', addressRegion: 'CO', postalCode: '81147', addressCountry: 'US' },
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], opens: '08:30', closes: '12:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], opens: '13:00', closes: '16:30' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Friday', opens: '08:00', closes: '12:00' },
  ],
  areaServed: ['Pagosa Springs', ...nearbyTowns],
  sameAs: [clinic.socials.facebook, clinic.socials.instagram, clinic.googleBusiness],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" style={{ '--press-duration': `${motionTiming.press * 1000}ms`, '--reveal-duration': `${motionTiming.reveal * 1000}ms`, '--scene-duration': `${motionTiming.scene * 1000}ms` } as CSSProperties}><body><noscript><style>{`.motion-heading-ink,.heading-follow,.provider-copy.heading-sequence>:not(.motion-heading){animation:none!important;opacity:1!important;transform:none!important;clip-path:none!important}`}</style></noscript><LanguageProvider><SiteMotion><a href="#main" className="skip-link"><T>Skip to content</T></a><Header /><main id="main">{children}</main><Footer /></SiteMotion></LanguageProvider><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicData).replace(/</g, '\\u003c') }} /></body></html>;
}
