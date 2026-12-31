import { T, EmergencyText, LocalizedElement, LocalizedLink as Link } from '@/components/language';
import { ArrowUpRight, AudioLines, Brain, Droplets, Ear, Medal, Orbit, Phone, Plus, ShieldCheck, TriangleAlert, Video, Volume2, Waves } from 'lucide-react';
import { clinic, nearbyTowns } from '@/lib/clinic';
import { publicAsset } from '@/lib/public-asset';
import content from '@/lib/care-content.json';
import { MuralPatch } from './mural';
import { SuddenLossNote } from './sudden-loss-note';
import { Reveal } from './motion-parts';
import { GoogleReviews } from './social-proof';
import { ReviewCarousel } from './review-carousel';

/** Page sections written from the answers and documents Dr. Melton supplied on December 29, 2026. */

export function TinnitusGuide() {
  const { evaluation, treatments, support, urgent, prompt, learn, resources } = content.tinnitus;
  return <>
    <div className="container tinnitus-guide">
      <section className="guide-split"><div><h2><T>How much is tinnitus affecting your life?</T></h2></div><div><p><T>For some people it is a small inconvenience. For others it affects sleep, concentration, mood, and relationships. Our private, five question check in can help you see how it affects you and whether an evaluation may help.</T></p><p className="guide-note"><T>It is an original wellness reflection, not the clinical TFI, and does not replace an evaluation. If you have any warning sign below, do not wait.</T></p><Link className="button" href="/assessment/"><T>Take the check in </T><ArrowUpRight size={16} /></Link></div></section>
      <section className="urgent-care" aria-labelledby="urgent-care"><h2 id="urgent-care"><TriangleAlert size={26} aria-hidden="true" /><T>When to get medical help first</T></h2>
        <dl>{urgent.map(([sign, action]) => <div key={sign}><dt><T>{sign}</T></dt><dd><EmergencyText>{action}</EmergencyText></dd></div>)}</dl>
        <h3><T>Arrange a prompt medical evaluation for</T></h3><ul className="plain-list">{prompt.map(item => <li key={item}><T>{item}</T></li>)}</ul><p><T>These signs do not always mean something serious, but they should be checked.</T></p></section>
      <section className="guide-split"><div><h2><T>{evaluation.title}</T></h2><p><T>{evaluation.text}</T></p><Link className="text-link" href="/book/"><T>Schedule a tinnitus evaluation</T> <ArrowUpRight size={16} /></Link></div><ul className="plain-list">{evaluation.list.map(item => <li key={item}><T>{item}</T></li>)}</ul></section>
      <section aria-labelledby="treatment-options"><h2 id="treatment-options"><T>Treatment options</T></h2><p className="guide-lead"><T>No single treatment is right for everyone. Your plan starts with your hearing, your symptoms, and your goals.</T></p>
        <div className="treatment-grid">{treatments.map(item => <article key={item.title}><h3><T>{item.title}</T></h3><p><T>{item.text}</T></p>{item.href && <a className="text-link" href={item.href} target="_blank" rel="noopener noreferrer"><T>{item.link}</T> <ArrowUpRight size={16} /></a>}</article>)}</div>
        <dl className="support-grid">{support.map(([title, text]) => <div key={title}><dt><T>{title}</T></dt><dd><T>{text}</T></dd></div>)}</dl></section>
      <section className="guide-split"><h2><T>Understanding tinnitus</T></h2><div className="faq-list">{learn.map(topic => <details name="tinnitus-guide" key={topic.q}><summary><T>{topic.q}</T><Plus size={19} /></summary><div>{topic.p.map(text => <p key={text}><T>{text}</T></p>)}{topic.l.length > 0 && <ul className="plain-list">{topic.l.map(item => <li key={item}><T>{item}</T></li>)}</ul>}</div></details>)}</div></section>
      <section className="guide-split"><div><h2><T>Care you can trust.</T></h2></div><div><p><T>Dr. Melton holds the Certificate Holder in Tinnitus Management credential, trained in Tinnitus Retraining Therapy through the program developed by Dr. Pawel Jastreboff, and is a Lenire® and Oto provider. His experience includes private practice, hospital ENT care, and university teaching.</T></p><Link className="text-link" href="/about/"><T>Get to know Dr. Melton </T><ArrowUpRight size={16} /></Link></div></section>
      <section className="guide-split"><div><h2><T>Reliable places to learn more</T></h2><p><T>These resources support professional care and do not replace it.</T></p></div><ul className="resource-links">{resources.map(([name, href, text]) => <li key={href}><a href={href} target="_blank" rel="noopener noreferrer"><strong>{name}</strong><ArrowUpRight size={16} aria-hidden="true" /></a><span><T>{text}</T></span></li>)}</ul></section>
    </div>
  </>;
}

/** Hearing care shows the two devices and a link. The hearing aids page (`full`) adds brands, styles, features and cost. */
export function HearingTechnology({ full = false }: { full?: boolean }) {
  const { featured, brands, styles, options } = content.hearingAids;
  return <section className="hearing-technology section-space" id="hearing-technology" aria-labelledby="technology-heading"><div className="container">
    <Reveal className="section-intro" still><h2 id="technology-heading"><T>Technology that</T><br /><T>fits your life.</T></h2><p><T>As an independent practice, we recommend hearing aids around your hearing, your needs, and your preferences.</T></p></Reveal>
    <div className="featured-aids">{featured.map(aid => <article key={aid.name}><LocalizedElement as="img" src={publicAsset(aid.image)} alt={aid.alt} width="880" height="880" loading="lazy" /><div><p className="featured-style"><T>{aid.style}</T></p><h3>{aid.name}</h3><p><T>{aid.text}</T></p><a className="text-link" href={aid.href} target="_blank" rel="noopener noreferrer"><T>Product details from Oticon</T> <ArrowUpRight size={16} /></a></div></article>)}</div>
    {full ? <>
      <div className="aid-details"><div><h3><T>Brands we work with</T></h3><ul className="plain-list">{brands.map(brand => <li key={brand}>{brand}</li>)}</ul></div><div><h3><T>Styles</T></h3><ul className="plain-list">{styles.map(item => <li key={item}><T>{item}</T></li>)}</ul></div><div><h3><T>Features to consider</T></h3><ul className="plain-list">{options.map(item => <li key={item}><T>{item}</T></li>)}</ul></div></div>
      <p className="guide-note"><T>The right choice depends on your hearing loss, ear anatomy, and needs. We also service hearing aids purchased elsewhere.</T></p>
      <div className="cost-note"><h3><T>Wondering about cost?</T></h3><p><T>We’ll go over your options and prices together before you decide.</T></p><Link className="text-link" href="/resources/#insurance"><T>How insurance works here</T> <ArrowUpRight size={16} /></Link></div>
    </> : <p className="guide-note"><T>The right choice depends on your hearing loss, ear anatomy, and needs. We also service hearing aids purchased elsewhere.</T></p>}
    {full ? <Link className="button" href="/book/"><T>Schedule a consultation</T><ArrowUpRight size={17} /></Link> : <Link className="button" href="/hearing-aids/"><T>See hearing aid options</T><ArrowUpRight size={17} /></Link>}
  </div></section>;
}

const serviceIcons = [Ear, AudioLines, Waves, Droplets, ShieldCheck, Orbit, Volume2, Brain, Medal, Video];
/** Neighbors in the two column grid never share a color. */
const serviceTones = [0, 1, 2, 3, 1, 0, 3, 2, 0, 1];

export function ServiceDirectory() {
  return <div className="container service-directory"><p className="guide-lead"><T>From our clinic in Pagosa Springs, we care for children, teens, adults, older adults, and Veterans, including patients with special communication or accessibility needs.</T></p>
    <div className="directory-grid">{content.directory.map((item, index) => { const Icon = serviceIcons[index]; return <section key={item.id} id={item.id}><MuralPatch tone={serviceTones[index]}><Icon size={26} /></MuralPatch><div><h2><T>{item.title}</T></h2><p><T>{item.text}</T></p>{item.list.length > 0 && <ul className="plain-list">{item.list.map(entry => <li key={entry}><T>{entry}</T></li>)}</ul>}{item.href ? <Link className="text-link" href={item.href}><T>{item.label}</T> <ArrowUpRight size={16} /></Link> : <a className="text-link" href={clinic.phoneHref}><Phone size={15} aria-hidden="true" /><T>Call to ask about this</T></a>}</div></section>; })}</div></div>;
}

/** Where the clinic is and when it is open, for pages about one service. */
function ClinicVisit() {
  return <section className="guide-split"><h2><T>Come see us in Pagosa.</T></h2><div><p>{clinic.name}<br />{clinic.address}<br />{clinic.city}</p><p><T>Monday to Thursday</T>: <T>8:30 to 12 & 1 to 4:30</T><br /><T>Friday</T>: <T>8 to 12</T></p><p><T>People drive in from all over, including</T> {nearbyTowns.slice(0, -1).join(', ')} <T>and</T> {nearbyTowns.at(-1)}.</p><a className="text-link" href={clinic.directions} target="_blank" rel="noopener noreferrer"><T>Get directions </T><ArrowUpRight size={16} /></a></div></section>;
}

/** Built only from wording the clinic already approved for its earwax card, directory and contact details. */
export function EarwaxGuide() {
  return <div className="container tinnitus-guide earwax-guide">
    <section className="guide-split"><h2><T>When hearing feels muffled</T></h2><div><p><T>Sometimes hearing feels muffled simply because of wax buildup in the ear canal. Professional earwax removal is a quick, gentle way to help optimal sound come through more clearly.</T></p><p><T>If you notice muffled hearing or a blocked feeling, let the team check your ears and discuss whether wax removal is appropriate for you.</T></p><SuddenLossNote /></div></section>
    <section className="guide-split"><h2><T>What your visit may include</T></h2><ul className="plain-list">{['Ear canal examination', 'Removal of impacted wax', 'Lighted curette removal or irrigation', 'Preventive care for hearing aid users', 'Guidance on proper ear care'].map(item => <li key={item}><T>{item}</T></li>)}</ul></section>
    <section className="guide-split"><h2><T>Do you wear hearing aids?</T></h2><div><p><T>We offer preventive ear care for hearing aid users, along with cleaning and repairs. We also service hearing aids purchased elsewhere.</T></p><Link className="text-link" href="/hearing-aids/"><T>About hearing aids</T> <ArrowUpRight size={16} /></Link></div></section>
    <ClinicVisit />
  </div>;
}

/** Built only from wording the clinic already approved for Hearing care, its service cards and Patient resources. */
export function HearingAidGuide() {
  return <>
    <div className="container tinnitus-guide aid-guide">
      <section className="guide-split"><h2><T>Hearing aids that fit your everyday</T></h2><div><p><T>The right technology is personal. Hearing aids are selected and programmed around your hearing, comfort, listening environments, and goals, with ongoing adjustments and support.</T></p><p><T>Hearing aids are medical devices precisely programmed, based on your hearing test, for sound in a range of hearing environments. Dr. Melton and team will fit, verify, and fine tune your devices over time to keep them performing their best.</T></p></div></section>
      <section className="guide-split"><h2><T>Care that continues after your fitting</T></h2><ul className="plain-list">{['Hearing aid selection and fitting', 'Programming and adjustments', 'Fitting verification', 'Follow up visits and fine tuning', 'Device cleaning and maintenance', 'Repair support across manufacturers', 'Service for devices purchased elsewhere', 'Auditory rehabilitation'].map(item => <li key={item}><T>{item}</T></li>)}</ul></section>
    </div>
    <HearingTechnology full />
    <div className="container tinnitus-guide aid-guide">
      <section className="guide-split"><h2><T>Hearing aid not working?</T></h2><div><p><T>Current patients may drop off hearing aids during business hours: Monday to Thursday 8:30 to 12 and 1 to 4:30, and Friday 8 to 12.</T></p><p><T>We also service hearing aids purchased elsewhere. Call us and we’ll help you with the next step.</T></p><a className="text-link" href={clinic.phoneHref}><Phone size={16} aria-hidden="true" /> <T>Call {clinic.phone}</T></a></div></section>
      <section className="guide-split"><h2><T>Do you also have tinnitus?</T></h2><div><p><T>For people with hearing loss, well fitted hearing aids can improve access to everyday sound, support communication, and may reduce awareness of tinnitus.</T></p><Link className="text-link" href="/tinnitus/"><T>Tinnitus care</T> <ArrowUpRight size={16} /></Link></div></section>
      <ClinicVisit />
    </div>
  </>;
}

export function TeamSection() {
  return <section className="team-section section-space" aria-labelledby="team-heading"><div className="container">
    <Reveal className="section-intro" still><h2 id="team-heading"><T>The people behind</T><br /><T>your care.</T></h2><p><T>You may meet them at the clinic or hear from them by phone.</T></p></Reveal>
    <div className="team-grid">{content.team.map(person => <article key={person.name}>
      {person.image ? <LocalizedElement as="img" src={publicAsset(person.image)} srcSet={person.largeWidth ? `${publicAsset(person.image)} 800w, ${publicAsset(person.image.replace('.webp', '-large.webp'))} ${person.largeWidth}w` : undefined} sizes="(max-width:600px) 260px, (min-width:1800px) 32vw, 400px" alt={person.alt ?? person.name} width="800" height="920" loading="lazy" /> : <div className="team-initials" aria-hidden="true">{person.name.split(' ').map(part => part[0]).join('')}</div>}
      <h3>{person.name}</h3><p className="team-role"><T>{person.role}</T></p>{person.bio.map(text => <p key={text}><T>{text}</T></p>)}
    </article>)}</div>
  </div></section>;
}

export function InsuranceSection() {
  return <section className="resource-item" id="insurance"><h2><T>Insurance and out of network benefits</T></h2>{content.insurance.map(text => <p key={text}><T>{text}</T></p>)}<Link className="text-link" href="/contact/"><T>Ask us about your coverage</T> <ArrowUpRight size={16} /></Link></section>;
}

export function HearingAidHelp() {
  return <section className="resource-item hearing-aid-help"><h2><T>Hearing aid not working?</T></h2><p><T>Current patients may drop off hearing aids during business hours: Monday to Thursday 8:30 to 12 and 1 to 4:30, and Friday 8 to 12.</T></p><p><T>We also service hearing aids purchased elsewhere. Call us and we’ll help you with the next step.</T></p><a className="text-link" href={clinic.phoneHref}><Phone size={16} aria-hidden="true" /> <T>Call {clinic.phone}</T></a></section>;
}

export function GoogleHighlight() {
  return <section className="google-highlight" aria-labelledby="google-highlight"><div className="container"><div className="google-highlight-intro"><h2 id="google-highlight"><T>Kind words from our neighbors.</T></h2><GoogleReviews verified /></div><ReviewCarousel /></div></section>;
}

export function SmsTerms() {
  return <article className="legal-content"><p><T>Last updated December 29, 2026.</T></p>
    {content.terms.map((section, index) => <section key={index}>{section.h && <h2><T>{section.h}</T></h2>}{section.p.map(text => <p key={text}><T>{text}</T></p>)}
      {section.l && <ul>{section.l.map(item => <li key={item}><T>{item}</T></li>)}</ul>}
      {section.quote && <blockquote lang="en">{section.quote}</blockquote>}
      {section.after?.map(text => <p key={text}><T>{text}</T></p>)}
      {section.contact && <p><T>You may also reach our team by phone at</T> <a href={clinic.phoneHref}>970-444-2314</a> <T>or by email at</T> <a href={`mailto:${clinic.email}`}>{clinic.email}</a>.</p>}
      {section.privacy && <p><Link href="/privacy/"><T>Read our full Privacy Policy</T></Link> <T>for information about how we collect, use and protect your information.</T></p>}
    </section>)}
    <h2><T>Contact Information</T></h2><p>Hearing and Tinnitus Solutions, P.C.<br />{clinic.address}<br />{clinic.city}<br /><T>Phone:</T> <a href={clinic.phoneHref}>970-444-2314</a><br /><T>Email:</T> <a href={`mailto:${clinic.email}`}>{clinic.email}</a></p>
  </article>;
}
