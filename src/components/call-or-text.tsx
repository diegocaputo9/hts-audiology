import { T } from '@/components/language';
import { MessageSquare, Phone } from 'lucide-react';
import { clinic } from '@/lib/clinic';

/** The clinic's number, large, with one tap to call and one tap to text. */
export function CallOrText() {
  return <div className="call-or-text"><p><T>Call or text</T><a href={clinic.phoneHref}>{clinic.phone}</a></p>
    <div><a className="button" href={clinic.phoneHref}><Phone size={17} aria-hidden="true" /><T>Call us</T></a><a className="button button-outline" href={clinic.smsHref}><MessageSquare size={17} aria-hidden="true" /><T>Text us</T></a></div></div>;
}
