import type { Metadata } from 'next';
import { homeTitle } from '@/lib/page-names';
import { translateText } from '@/lib/i18n/translate';
import { alternates, homeDescription, shareCard } from '@/lib/site';

export { default } from '../page';
export const metadata: Metadata = { title: { absolute: homeTitle.es }, description: translateText(homeDescription, 'es'), ...shareCard('Hearing & Tinnitus Solutions', undefined, '/', 'es'), alternates: alternates('/', 'es') };
