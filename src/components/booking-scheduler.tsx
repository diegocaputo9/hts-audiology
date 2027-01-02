'use client';
import { T, LocalizedElement, LocalizedLink as Link, useLanguage } from '@/components/language';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { clinic, visitTypes } from '@/lib/clinic';
import { isMonthEnding } from '@/lib/month-end.mjs';
import { CallOrText } from './call-or-text';
import { PrintHeader } from './print-header';
import { GoogleReviews } from './social-proof';
import { SuddenLossNote } from './sudden-loss-note';

/** The clinic's own CounselEAR request page comes first, then calling or texting, then the two visits (Diego, December 31, 2026). This site never receives what is entered there. */
export function BookingScheduler() {
  const { language } = useLanguage();
  // CounselEAR's first step is short and its calendar is tall. Its page cannot report its height, but
  // choosing a visit moves focus into the frame, so the window opens up then. It also scrolls inside.
  const frame = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  // Checked on each visit, so the tip comes and goes by itself every month (Diego, January 2, 2027).
  const [monthEnding, setMonthEnding] = useState(false);
  useEffect(() => setMonthEnding(isMonthEnding()), []);
  // CounselEAR's first box is its location step. The clinic has one location, so the box does nothing and
  // is kept out of view (Diego, December 31, 2026). `cut` is its height with the space around it: its title
  // takes a second line on narrow phones. CounselEAR reports each finished step. After the visit comes the
  // calendar, which fits without scrolling. The steps after that scroll inside the frame, so from then on,
  // and if their page ever reloads, the whole page shows and nothing can be hidden.
  const [masked, setMasked] = useState(true);
  const [cut, setCut] = useState(122);
  useEffect(() => {
    const holder = frame.current, iframe = holder?.querySelector('iframe');
    const pen = document.createElement('canvas').getContext('2d');
    if (!holder || !iframe || !pen) return;
    let steps = 0;
    const stepped = (event: MessageEvent) => {
      if (event.source === iframe.contentWindow && event.origin === new URL(clinic.schedulerEmbed).origin && ++steps > 1) setMasked(false);
    };
    const reloaded = () => { if (steps) setMasked(false); };
    const resize = new ResizeObserver(() => {
      pen.font = '700 18px Verdana, Helvetica';
      setCut(pen.measureText('Hearing and Tinnitus Solutions').width > holder.clientWidth - 72 ? 144 : 122);
    });
    window.addEventListener('message', stepped);
    iframe.addEventListener('load', reloaded);
    resize.observe(holder);
    return () => { window.removeEventListener('message', stepped); iframe.removeEventListener('load', reloaded); resize.disconnect(); };
  }, []);
  useEffect(() => {
    const check = () => { if (frame.current?.querySelector('iframe') === document.activeElement) setOpen(true); };
    const blurred = () => window.setTimeout(check, 0);
    window.addEventListener('blur', blurred);
    document.addEventListener('focusin', check);
    return () => { window.removeEventListener('blur', blurred); document.removeEventListener('focusin', check); };
  }, []);
  return <div className="booking-grid"><PrintHeader title="Your visit" />
    <div className="booking-main">
    <section id="request" className="scheduler" aria-labelledby="scheduler-title">
      <div className="scheduler-heading"><div className="scheduler-reviews"><GoogleReviews /></div><h2 id="scheduler-title"><T>Request your appointment</T></h2><p><T>Choose a visit, then a day marked available. Your request goes directly to the clinic.</T></p>{monthEnding && <p><T>If this month shows no available days, use the arrow beside the month to see the next one, or call us.</T></p>}
        {language === 'es' && <p className="scheduler-language">El calendario de la clínica está en inglés. Si prefiere ayuda en español, llámenos.</p>}</div>
      <div className="scheduler-clinic"><h3>{clinic.name}</h3><address>{clinic.address}<br />{clinic.city}<br /><a href={clinic.phoneHref}>{clinic.phone}</a></address></div>
      <div ref={frame} className="scheduler-window" data-open={open} data-masked={masked} style={{ '--cut': `${masked ? cut : 0}px` } as CSSProperties}><LocalizedElement as="iframe" title="Appointment request calendar from CounselEAR" src={clinic.schedulerEmbed} referrerPolicy="no-referrer" /></div>
      <div className="scheduler-next"><h3><T>What happens next</T></h3><p><T>This is a request. We’ll contact you to confirm your time.</T></p></div>
      <div className="scheduler-footer"><a className="text-link" href={clinic.scheduler} target="_blank" rel="noopener noreferrer"><T>Open the calendar in a new tab</T> <ArrowUpRight size={16} aria-hidden="true" /></a></div>
      <p className="scheduler-note"><T>Calendar by CounselEAR, the clinic’s scheduling service. Times are Mountain Time.</T> <Link href="/privacy/"><T>Privacy policy</T></Link></p>
    </section>
    <CallOrText />
    <SuddenLossNote />
    </div>
    {/* On English phones only the free screening shows: the calendar above already describes both visits. It is in English, so Spanish keeps them (Diego, January 2, 2027). */}
    <section className="booking-visits" data-language={language} aria-labelledby="visit-types">
      <h2 id="visit-types"><T>Two ways to start.</T></h2>
      {visitTypes.map(visit => <article className="visit-type" key={visit.title}>
        <div className="visit-type-heading"><h3><T>{visit.title}</T></h3></div>
        <p className="visit-type-length"><T>60 minutes with Dr. Melton</T></p>
        <p><T>{visit.summary}</T></p>
        <ul>{visit.details.map(detail => <li key={detail}><T>{detail}</T></li>)}</ul>
      </article>)}
      <p><T>If ringing or other sounds are your main concern, choose the tinnitus evaluation.</T></p>
      <p><T>Visits are by appointment. Current patients may drop off hearing aids during business hours.</T></p>
      <div className="not-ready"><h3><T>Not ready yet?</T></h3><p><T>Start with our free online hearing screening.</T></p><a className="text-link" href={clinic.screening} target="_blank" rel="noopener noreferrer"><T>Start the hearing screening </T><ArrowUpRight size={16} aria-hidden="true" /></a></div>
    </section>
  </div>;
}
