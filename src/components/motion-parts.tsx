'use client';
import { Say, T, LocalizedElement } from '@/components/language';

import { publicAsset } from '@/lib/public-asset';

import { useEffect, useState } from 'react';
import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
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

/**
 * The map. On Home it waits out of the way of the first screen, then loads in full at the visitor's first touch or scroll,
 * or a few seconds after the page is ready, so it is finished long before anyone reaches it. The clinic's name and
 * address sit behind it, so even a very fast scroll never meets an empty box. Without JavaScript the browser loads it near view.
 */
export function MapPanel({ lazy = false }: { lazy?: boolean }) {
  const [stage, setStage] = useState<'waiting' | 'loading' | 'ready'>('waiting');
  useEffect(() => {
    if (!lazy) return;
    const starts = ['scroll', 'touchstart', 'pointerdown', 'keydown'] as const;
    let timer: number | undefined;
    const start = () => { stop(); setStage(current => current === 'waiting' ? 'loading' : current); };
    const later = () => { timer = window.setTimeout(start, 3000); };
    const stop = () => { window.clearTimeout(timer); window.removeEventListener('load', later); starts.forEach(name => window.removeEventListener(name, start)); };
    starts.forEach(name => window.addEventListener(name, start, { passive: true }));
    if (document.readyState === 'complete') later(); else window.addEventListener('load', later);
    return stop;
  }, [lazy]);
  useEffect(() => {
    // Never leave the map hidden if its load signal was missed.
    if (stage !== 'loading') return;
    const timer = window.setTimeout(() => setStage('ready'), 6000);
    return () => window.clearTimeout(timer);
  }, [stage]);
  return <div className="map-panel map-panel-live" data-map={lazy ? stage : undefined}>
    <div className="map-waiting" aria-hidden="true"><MapPin size={26} /><strong>{clinic.name}</strong><span>{clinic.address}<br />{clinic.city}</span></div>
    <LocalizedElement as="iframe" title="Map of Hearing and Tinnitus Solutions in Pagosa Springs" src="https://maps.google.com/maps?q=2343A%20Eagle%20Drive%20Pagosa%20Springs%20CO%2081147&output=embed" loading={lazy && stage === 'waiting' ? 'lazy' : 'eager'} onLoad={() => setStage('ready')} referrerPolicy="no-referrer" />
    <a className="map-directions" href={clinic.directions} target="_blank" rel="noopener noreferrer"><T>Open directions in Google Maps </T><ArrowUpRight size={16} /></a>
  </div>;
}
