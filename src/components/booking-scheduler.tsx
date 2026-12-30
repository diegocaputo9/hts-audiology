'use client';
import { T, LocalizedElement, useLanguage } from '@/components/language';
import { ArrowUpRight, Phone } from 'lucide-react';
import { clinic, visitTypes } from '@/lib/clinic';
import { PrintHeader } from './print-header';
import { SuddenLossNote } from './sudden-loss-note';

/** Visit prices beside the clinic's own CounselEAR request page. This site never receives what is entered there. */
export function BookingScheduler() {
  const { language } = useLanguage();
  return <><SuddenLossNote /><div className="booking-grid"><PrintHeader title="Visit prices" />
    <section className="booking-visits" aria-labelledby="visit-types">
      <h2 id="visit-types"><T>Two ways to start.</T></h2>
      {visitTypes.map(visit => <article className="visit-type" key={visit.title}>
        <div className="visit-type-heading"><h3><T>{visit.title}</T></h3><strong>{visit.price}</strong></div>
        <p className="visit-type-length"><T>60 minutes with Dr. Melton</T></p>
        <p><T>{visit.summary}</T></p>
        <ul>{visit.details.map(detail => <li key={detail}><T>{detail}</T></li>)}</ul>
      </article>)}
      <p><T>If tinnitus is your main concern, the hearing and tinnitus price applies even when you choose a hearing evaluation.</T></p>
      <p><T>Visits are by appointment. Current patients may drop off hearing aids during business hours.</T></p>
    </section>
    <section id="request" className="scheduler" aria-labelledby="scheduler-title">
      <div className="scheduler-heading"><h2 id="scheduler-title"><T>Request your appointment</T></h2><p><T>Choose a visit, then a day marked available. Your request goes directly to the clinic.</T></p><p><T>If this month shows no available days, use the arrow beside the month to see the next one, or call us.</T></p>
        {language === 'es' && <p className="scheduler-language">El calendario de la clínica está en inglés. Si prefiere ayuda en español, llámenos.</p>}</div>
      <div className="scheduler-window"><LocalizedElement as="iframe" title="Appointment request calendar from CounselEAR" src={clinic.schedulerEmbed} referrerPolicy="no-referrer" /></div>
      <div className="scheduler-footer"><a className="text-link" href={clinic.scheduler} target="_blank" rel="noopener noreferrer"><T>Open the calendar in a new tab</T> <ArrowUpRight size={16} aria-hidden="true" /></a><a className="text-link" href={clinic.phoneHref}><Phone size={16} aria-hidden="true" /> <T>Call {clinic.phone}</T></a></div>
      <p className="scheduler-note"><T>The calendar is provided by CounselEAR, the clinic’s scheduling service. This website does not receive or store what you enter there. Times are Mountain Time.</T></p>
    </section>
  </div></>;
}
