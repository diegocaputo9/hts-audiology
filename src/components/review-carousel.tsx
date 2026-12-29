'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { T, LocalizedElement, useLanguage } from '@/components/language';
import { googleReviewExcerpts as reviews } from '@/lib/clinic';

const readingTime = 6000;

/** One exact Google review excerpt at a time. Pauses on hover, focus, off screen, in a hidden tab and on request. */
export function ReviewCarousel() {
  const { language } = useLanguage();
  const reduced = useReducedMotion();
  const region = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [slide, setSlide] = useState({ index: 0, last: -1, forward: true });
  const [playing, setPlaying] = useState(false);
  const [held, setHeld] = useState(false);
  const [visible, setVisible] = useState(false);
  const move = (step: number) => setSlide(({ index }) => ({ index: (index + step + reviews.length) % reviews.length, last: index, forward: step > 0 }));

  useEffect(() => { if (reduced !== null) setPlaying(!reduced); }, [reduced]);
  useEffect(() => {
    if (!region.current) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .5 });
    observer.observe(region.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!playing || held || !visible) return;
    const timer = window.setInterval(() => { if (!document.hidden) move(1); }, readingTime);
    return () => window.clearInterval(timer);
  }, [playing, held, visible, slide.index]);

  return <LocalizedElement as="div" ref={region} className="review-carousel" role="region" aria-roledescription="carousel" aria-label="What people say on Google"
    onPointerEnter={(event: React.PointerEvent) => { if (event.pointerType === 'mouse') setHeld(true); }} onPointerLeave={() => setHeld(false)}
    onFocus={(event: React.FocusEvent) => { if (event.target.matches(':focus-visible')) setHeld(true); }} onBlur={() => setHeld(false)}
    onTouchStart={(event: React.TouchEvent) => { touch.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }; }}
    onTouchEnd={(event: React.TouchEvent) => {
      if (!touch.current) return;
      const x = event.changedTouches[0].clientX - touch.current.x, y = event.changedTouches[0].clientY - touch.current.y;
      touch.current = null;
      if (Math.abs(x) > 40 && Math.abs(x) > Math.abs(y) * 1.5) move(x < 0 ? 1 : -1);
    }}>
    <div className="review-slides" data-direction={slide.forward ? 'forward' : 'back'} aria-live={playing ? 'off' : 'polite'}>
      {reviews.map((quote, i) => <figure key={quote} aria-hidden={i !== slide.index} data-state={i === slide.index ? (slide.last < 0 ? 'first' : 'active') : i === slide.last ? 'leaving' : 'waiting'}>
        <blockquote>“<T>{quote}</T>”</blockquote>
        <figcaption><T>Google review</T>{language === 'es' && ' · Traducida del inglés'}</figcaption>
      </figure>)}
    </div>
    <div className="review-controls">
      <LocalizedElement as="button" type="button" aria-label="Previous review" onClick={() => move(-1)}><ChevronLeft size={20} aria-hidden="true" /></LocalizedElement>
      <LocalizedElement as="button" type="button" aria-label={playing ? 'Pause reviews' : 'Play reviews'} onClick={() => setPlaying(!playing)}>{playing ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}</LocalizedElement>
      <LocalizedElement as="button" type="button" aria-label="Next review" onClick={() => move(1)}><ChevronRight size={20} aria-hidden="true" /></LocalizedElement>
      <span aria-hidden="true">{slide.index + 1} / {reviews.length}</span>
    </div>
  </LocalizedElement>;
}
