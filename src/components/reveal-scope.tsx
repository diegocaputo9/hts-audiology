'use client';

import { usePathname } from 'next/navigation';
import { headingWasSeen, rememberHeading, subscribeHeadingMemory } from '@/lib/heading-memory';
import { motionTiming } from '@/lib/motion';
import { useLayoutEffect, useRef, type ReactNode } from 'react';

/**
 * A section title rises first, then its supporting items follow in order.
 * Playback waits until the section has stayed on screen for a moment, so a fast
 * scroll never spends an animation out of sight: the section plays when the
 * visitor settles on it or comes back. Scrolling itself is never slowed.
 */
const dwellMs = 140;
const titleMs = 900; // deliberate heading token, matching the home title lines
const itemStartMs = 380;
const itemStaggerMs = 80;

export function RevealScope({ as: Tag = 'div', name, className, id, children, labelledBy }: {
  as?: 'div' | 'section'; name: string; className?: string; id?: string; children: ReactNode; labelledBy?: string;
}) {
  const path = usePathname();
  const scope = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const element = scope.current;
    if (!element) return;
    const key = `${path}:reveal:${name}`;
    const reduced = matchMedia('(prefers-reduced-motion:reduce)');
    let observer: IntersectionObserver | undefined;
    let dwell = 0;
    let finish = 0;
    const rest = () => { element.dataset.revealState = 'rest'; };
    function play() {
      observer?.disconnect();
      rememberHeading(key);
      const items = Array.from(element!.querySelectorAll<HTMLElement>('[data-reveal=item]'));
      items.forEach((item, index) => item.style.setProperty('--reveal-at', `${itemStartMs + Math.min(index, 7) * itemStaggerMs}ms`));
      element!.dataset.revealState = 'play';
      const last = itemStartMs + Math.min(Math.max(items.length - 1, 0), 7) * itemStaggerMs + motionTiming.reveal * 1000;
      finish = window.setTimeout(rest, Math.max(titleMs, last, motionTiming.scene * 1000 + 200));
    }
    function setup() {
      observer?.disconnect();
      clearTimeout(dwell);
      clearTimeout(finish);
      if (reduced.matches || headingWasSeen(key)) { rest(); return; }
      element!.dataset.revealState = 'wait';
      observer = new IntersectionObserver(entries => {
        const entry = entries[entries.length - 1];
        clearTimeout(dwell);
        if (entry.isIntersecting) dwell = window.setTimeout(play, dwellMs);
      }, { rootMargin: '0px 0px -14% 0px', threshold: 0 });
      observer.observe(element!);
    }
    const unsubscribe = subscribeHeadingMemory(setup);
    setup();
    reduced.addEventListener('change', setup);
    return () => { observer?.disconnect(); clearTimeout(dwell); clearTimeout(finish); unsubscribe(); reduced.removeEventListener('change', setup); };
  }, [path, name]);

  return <Tag ref={scope as never} id={id} aria-labelledby={labelledBy} className={className} data-reveal-scope={name} data-reveal-state="wait">{children}</Tag>;
}
