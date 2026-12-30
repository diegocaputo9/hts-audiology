'use client';
import { Say, T, LocalizedElement } from '@/components/language';

import { publicAsset } from '@/lib/public-asset';

import { ArrowUpRight, Phone } from 'lucide-react';
import { LocalizedLink as Link } from '@/components/language';
import { clinic } from '@/lib/clinic';
import { GoogleReviews } from './social-proof';

export function Reveal({ children, className = '', still = false, sequence = false }: { children: React.ReactNode; className?: string; still?: boolean; sequence?: boolean }) {
  // Protect the portrait story and patient contact/service controls from scroll fading.
  const staticContent = /(?:^| )(?:provider-(?:portrait|copy)|visit-grid|service-disclosures)(?: |$)/.test(className);
  return <div data-sequence-state={sequence ? 'pending' : undefined} className={`${className}${sequence ? ' heading-sequence' : ''}${still || staticContent ? '' : ' reveal-surface'}`}><T>{children}</T></div>;
}

/** Dr. Melton's real portrait, still, with the headline shown at once. Approved by Diego on December 30, 2026. */
export function Hero() {
  const portrait = (width: number, type = 'webp') => publicAsset(`/images/robert-melton-portrait-${width}.${type}`);
  // The phone hint stays below the real width so large iPhones load the light 1000px file.
  const portraitSizes = '(max-width:700px) 74vw, (min-width:1800px) 44vw, 660px';
  return <section className="hero" aria-labelledby="hero-heading">
    <div className="hero-frame">
      <figure className="hero-portrait">
        <picture>
          <source type="image/avif" srcSet={[800, 1000, 1400, 1680].map(width => `${portrait(width, 'avif')} ${width}w`).join(', ')} sizes={portraitSizes} />
          <LocalizedElement as="img" src={portrait(1000)} srcSet={[480, 800, 1000, 1400, 1680].map(width => `${portrait(width)} ${width}w`).join(', ')} sizes={portraitSizes} width="1680" height="2010" fetchPriority="high" alt="Dr. Robert Melton, Doctor of Audiology" />
        </picture>
        <figcaption className="hero-name"><strong><T>Dr. Robert Melton</T></strong><span><Say en="Doctor of Audiology" es="Doctor en Audiología" /></span></figcaption>
      </figure>
      <div className="hero-content">
        <h1 id="hero-heading"><T>Life sounds</T><br /><T>better connected.</T></h1>
        <p><T>Hearing exams and tinnitus care with Dr. Robert Melton, here in Pagosa Springs.</T></p>
        <div className="hero-actions">
          <Link href="/book/" className="button button-light"><T>Book a hearing exam</T> <ArrowUpRight size={18} aria-hidden="true" /></Link>
          <LocalizedElement as="a" href={clinic.phoneHref} className="button hero-call" aria-label={`Call ${clinic.phone}`}><Phone size={18} aria-hidden="true" />{clinic.phone}</LocalizedElement>
        </div>
        <GoogleReviews verified />
      </div>
    </div>
  </section>;
}

export function MapPanel({ lazy = false }: { lazy?: boolean }) {
  return <div className="map-panel map-panel-live">
    <LocalizedElement as="iframe" title="Map of Hearing and Tinnitus Solutions in Pagosa Springs" src="https://maps.google.com/maps?q=2343A%20Eagle%20Drive%20Pagosa%20Springs%20CO%2081147&output=embed" loading={lazy ? 'lazy' : 'eager'} referrerPolicy="no-referrer" />
    <a className="map-directions" href={clinic.directions} target="_blank" rel="noopener noreferrer"><T>Open directions in Google Maps </T><ArrowUpRight size={16} /></a>
  </div>;
}
