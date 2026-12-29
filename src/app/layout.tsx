import { publicAsset } from '@/lib/public-asset';

import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import { motionTiming } from '@/lib/motion';
import { allowIndexing, pageUrl } from '@/lib/site';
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
  openGraph: { title: 'Hearing & Tinnitus Solutions', description: 'Personal hearing and tinnitus care in Pagosa Springs, Colorado.', siteName: 'Hearing & Tinnitus Solutions', url: pageUrl('/'), images: [{ url: pageUrl('/images/hts-melton-share-v2.png'), width:1200, height:630, type:'image/png', alt:'Dr. Robert Melton on a light background with Hearing & Tinnitus Solutions' }], type: 'website' },
  twitter: { card:'summary_large_image', title:'Hearing & Tinnitus Solutions', description:'Personal hearing and tinnitus care in Pagosa Springs, Colorado.', images:[pageUrl('/images/hts-melton-share-v2.png')] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" style={{ '--press-duration': `${motionTiming.press * 1000}ms`, '--reveal-duration': `${motionTiming.reveal * 1000}ms`, '--scene-duration': `${motionTiming.scene * 1000}ms` } as CSSProperties}><body><noscript><style>{`.motion-heading-ink,.heading-follow,.provider-copy.heading-sequence>:not(.motion-heading){animation:none!important;opacity:1!important;transform:none!important;clip-path:none!important}`}</style></noscript><LanguageProvider><SiteMotion><a href="#main" className="skip-link"><T>Skip to content</T></a><Header /><main id="main">{children}</main><Footer /></SiteMotion></LanguageProvider></body></html>;
}
