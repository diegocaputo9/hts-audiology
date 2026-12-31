import type { Metadata } from 'next';
import { services } from './clinic';
import { translateText, type Language } from './i18n/translate';
import { pageNames } from './page-names';
import { alternates, shareCard } from './site';

const { assessment, ...contentPages } = pageNames;
/** Pages built by src/app/[slug] and its Spanish twin. The check in has its own route. */
export const pageTitles: Record<string, string> = contentPages;
/** Search result descriptions, reusing copy already on each page. */
const pageDescriptions: Record<string, string> = {
  about:'Meet Dr. Robert Melton, Doctor of Audiology in Pagosa Springs, Colorado, and the team at Hearing & Tinnitus Solutions, formerly Hurst Hearing.',
  hearing:services.hearing.intro, tinnitus:services.tinnitus.intro, cognition:services.cognition.intro,
  resources:'Helpful details, simple next steps, and answers to the questions we hear most.',
  services:'Hearing evaluations, hearing aids, tinnitus care, earwax removal, custom protection, Veterans care, and telehealth in Pagosa Springs, Colorado.',
  'terms-and-conditions':'Terms for text messages from Hearing and Tinnitus Solutions, P.C., including how to opt in, opt out, and get help.',
  contact:'Call, email, or visit Hearing & Tinnitus Solutions at 2343A Eagle Drive, Pagosa Springs, Colorado.',
  book:'Request a hearing or tinnitus evaluation with Dr. Robert Melton in Pagosa Springs, Colorado. Pick a visit and an open day online, or call us.',
  privacy:'How this website handles information, how customer care messages work, and how to contact the practice about your privacy.',
  accessibility:'We want this website to be useful and approachable, however you browse.',
};

/** Search and sharing details for one page in one language. */
export function describePage(slug: string, language: Language = 'en'): Metadata {
  const title = pageTitles[slug] || 'Page not found';
  return { title: translateText(title, language), description: pageDescriptions[slug] && translateText(pageDescriptions[slug], language), alternates: alternates(`/${slug}/`, language), ...shareCard(title, pageDescriptions[slug], `/${slug}/`, language) };
}

export function describeCheckIn(language: Language = 'en'): Metadata {
  const title = pageNames.assessment;
  const description = 'A private, original five question reflection on the past week. No signup, no saved answers, and a printable summary for your next visit.';
  return { title: translateText(title, language), description: translateText(description, language), ...shareCard(title, description, '/assessment/', language), alternates: alternates('/assessment/', language) };
}
