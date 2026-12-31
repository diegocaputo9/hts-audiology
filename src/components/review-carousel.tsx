'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, Star } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { T, LocalizedElement, useLanguage } from '@/components/language';
import { clinic, googleReviews, type GoogleReview } from '@/lib/clinic';
import { publicAsset } from '@/lib/public-asset';

const readingTime = 5000;
const initialColors = ['#5d4037', '#00796b', '#512da8', '#b3401b', '#33691e', '#8e2457', '#1a5fa8'];

function GoogleMark() {
  return <svg width="26" height="26" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.7 1.2 9.2 3.6l6.9-6.9C35.9 2.4 30.5 0 24 0 14.6 0 6.5 5.4 2.6 13.2l8 6.2C12.4 13.7 17.7 9.5 24 9.5z" /><path fill="#4285F4" d="M47 24.6c0-1.6-.2-3.1-.4-4.6H24v9h12.9c-.6 3-2.2 5.5-4.8 7.2l7.7 6C44.4 38 47 31.8 47 24.6z" /><path fill="#FBBC05" d="M10.5 28.6A14.5 14.5 0 0 1 9.8 24c0-1.6.3-3.1.8-4.6l-8-6.2A24 24 0 0 0 0 24c0 3.9.9 7.5 2.6 10.8l7.9-6.2z" /><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.7-6c-2.2 1.5-4.9 2.3-8.2 2.3-6.3 0-11.6-4.2-13.5-9.9l-7.9 6.2C6.5 42.6 14.6 48 24 48z" /></svg>;
}

function ReviewCard({ review, index, near }: { review: GoogleReview; index: number; near: boolean }) {
  const { language } = useLanguage();
  return <>
    <header>
      {review.photo
        ? <img src={publicAsset(`/images/reviewers/${review.photo}.webp`)} alt="" width="48" height="48" loading={near ? 'eager' : 'lazy'} decoding="async" />
        : <span className="review-initial" style={{ background: initialColors[index % initialColors.length] }} aria-hidden="true">{review.name[0]}</span>}
      <div><strong translate="no">{review.name}</strong>
        <LocalizedElement as="span" className="review-stars" role="img" aria-label="5 out of 5 stars">{Array.from({ length: 5 }, (_, i) => <Star key={i} size={17} fill="currentColor" strokeWidth={0} />)}</LocalizedElement></div>
    </header>
    <blockquote><T>{review.text}</T></blockquote>
    <footer><GoogleMark /><span><small><T>Posted on</T></small><LocalizedElement as="a" href={clinic.googleBusiness} target="_blank" rel="noopener noreferrer" aria-label="Google (opens in a new tab)">Google</LocalizedElement></span>
      {language === 'es' && <small className="review-translated">Traducida del inglés</small>}</footer>
  </>;
}

/** Public Google reviews as a row of cards. Moves one card at a time and loops; swipes natively. */
export function ReviewCarousel() {
  const reduced = useReducedMotion();
  const track = useRef<HTMLUListElement>(null);
  const [playing, setPlaying] = useState(false);
  const [held, setHeld] = useState(false);
  const [visible, setVisible] = useState(false);
  const [near, setNear] = useState(false);

  /** The row is rendered twice; a jump of exactly one copy is invisible, so it never runs out. */
  const copyWidth = (row: HTMLUListElement) => (row.children[googleReviews.length] as HTMLElement).offsetLeft - (row.children[0] as HTMLElement).offsetLeft;
  const move = (step: number) => {
    const row = track.current;
    if (!row) return;
    const loop = copyWidth(row), card = loop / googleReviews.length;
    let at = Math.round(row.scrollLeft / card);
    if (step < 0 && at <= 0) at += googleReviews.length;
    if (step > 0 && at >= googleReviews.length) at -= googleReviews.length;
    row.scrollTo({ left: at * card, behavior: 'instant' });
    row.scrollTo({ left: (at + step) * card, behavior: reduced ? 'instant' : 'smooth' });
  };

  useEffect(() => { if (reduced !== null) setPlaying(!reduced); }, [reduced]);
  useEffect(() => {
    if (!track.current) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .4 });
    observer.observe(track.current);
    return () => observer.disconnect();
  }, []);
  // Cards waiting off to the side would load their picture only once they slide in. Load them all just before the row appears.
  useEffect(() => {
    if (!track.current) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setNear(true); observer.disconnect(); } }, { rootMargin: '1000px 0px' });
    observer.observe(track.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!playing || held || !visible) return;
    const timer = window.setInterval(() => { if (!document.hidden) move(1); }, readingTime);
    return () => window.clearInterval(timer);
  }, [playing, held, visible, reduced]);

  return <LocalizedElement as="div" className="review-carousel" role="region" aria-label="What people say on Google"
    onPointerEnter={(event: React.PointerEvent) => { if (event.pointerType === 'mouse') setHeld(true); }} onPointerLeave={() => setHeld(false)}
    onFocus={(event: React.FocusEvent) => { if (event.target.matches(':focus-visible')) setHeld(true); }} onBlur={() => setHeld(false)}
    onTouchStart={() => setHeld(true)} onTouchEnd={() => setHeld(false)} onTouchCancel={() => setHeld(false)}>
    <ul ref={track} className="review-track">
      {[0, 1].flatMap(copy => googleReviews.map((review, i) => <li key={`${copy}${review.name}`} aria-hidden={copy === 1 || undefined} inert={copy === 1}><ReviewCard review={review} index={i} near={near} /></li>))}
    </ul>
    <div className="review-controls">
      <LocalizedElement as="button" type="button" aria-label="Previous review" onClick={() => move(-1)}><ChevronLeft size={20} aria-hidden="true" /></LocalizedElement>
      <LocalizedElement as="button" type="button" aria-label={playing ? 'Pause reviews' : 'Play reviews'} onClick={() => setPlaying(!playing)}>{playing ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}</LocalizedElement>
      <LocalizedElement as="button" type="button" aria-label="Next review" onClick={() => move(1)}><ChevronRight size={20} aria-hidden="true" /></LocalizedElement>
    </div>
  </LocalizedElement>;
}
