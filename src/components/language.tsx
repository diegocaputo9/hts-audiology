'use client';

import { createContext, useContext, useEffect, useLayoutEffect, useRef, Children, createElement, type ReactNode, type ComponentProps } from 'react';
import NextLink from 'next/link';
import { usePathname } from 'next/navigation';
import { translateText, type Language } from '@/lib/i18n/translate';
import { homeTitle, pageNames } from '@/lib/page-names';
import { LanguageFlag } from '@/components/language-flag';
import { holdLayout } from '@/lib/steady-switch';

export { translateText, type Language };

const LanguageContext = createContext({ language: 'en' as Language, setLanguage: (_: Language) => {}, t: (text: string) => text });
/** Spanish pages live under /es/. The address decides the language, so links, refresh and search all agree. */
const spanishPath = /^\/es(?=\/|$)/;
/** The page's address without the language, the same in English and Spanish. */
export const usePagePath = () => usePathname().replace(spanishPath, '') || '/';
const inLanguage = (path: string, language: Language) => language === 'es' ? `/es${path}` : path;
const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export function LanguageProvider({ children }: { children: ReactNode }) {
  const language: Language = spanishPath.test(usePathname()) ? 'es' : 'en';
  const path = usePagePath();
  const t = (text: string) => translateText(text, language);
  const settle = useRef<(() => void) | null>(null);
  // Changing the address in place keeps the page, its answers and anything typed. Nothing reloads.
  const setLanguage = (next: Language) => {
    if (next === language) return;
    const change = () => new Promise<void>(done => {
      const finish = holdLayout(next);
      settle.current = () => { finish(); done(); };
      const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
      window.history.replaceState(null, '', `${base}${inLanguage(path, next)}${location.search}${location.hash}`);
    });
    // A short crossfade, so the words change softly instead of snapping.
    if (document.startViewTransition && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
      document.documentElement.classList.add('is-switching-language');
      document.startViewTransition(change).finished.finally(() => document.documentElement.classList.remove('is-switching-language'));
    } else void change();
  };
  useIsomorphicLayoutEffect(() => { settle.current?.(); settle.current = null; }, [language]);
  useEffect(() => {
    document.documentElement.lang = language;
    const slug = path.split('/').filter(Boolean).at(-1) || '';
    document.title = slug ? (pageNames[slug] ? `${t(pageNames[slug])} | Hearing & Tinnitus Solutions` : document.title) : homeTitle[language];
  }, [language, path]);
  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>;
}
export const useLanguage = () => useContext(LanguageContext);
export function T({ children }: { children?: ReactNode }) {
  const { t } = useLanguage();
  return <>{Children.map(children, child => typeof child === 'string' ? t(child) : child)}</>;
}
function translateAttributes(props: Record<string, unknown>, t: (value: string) => string) {
  const next = { ...props };
  for (const key of ['alt', 'title', 'aria-label', 'aria-valuetext', 'placeholder']) if (typeof next[key] === 'string') next[key] = t(next[key] as string);
  return next;
}
export function LocalizedElement({ as, ...props }: { as: string; children?: ReactNode; [key: string]: unknown }) {
  const { t } = useLanguage();
  return createElement(as, translateAttributes(props, t));
}
export function LocalizedLink(props: ComponentProps<typeof NextLink>) {
  const { t, language } = useLanguage();
  const href = typeof props.href === 'string' && props.href.startsWith('/') ? inLanguage(props.href, language) : props.href;
  return <NextLink {...props} href={href} aria-label={props['aria-label'] ? t(props['aria-label']) : undefined} title={props.title ? t(props.title) : undefined} />;
}
/** Translated text whose emergency numbers can be tapped to call. */
export function EmergencyText({ children }: { children: string }) {
  const { t } = useLanguage();
  return <>{t(children).split(/\b(911|988)\b/).map((part, i) => i % 2 ? <a key={i} className="emergency-number" href={`tel:${part}`}>{part}</a> : part)}</>;
}
/** For the few lines whose Spanish depends on who is being described. */
export function Say({ en, es }: { en: string; es: string }) { return <>{useLanguage().language === 'es' ? es : en}</>; }
export function LanguageSwitcher({ compact = false, flags = false }: { compact?: boolean; flags?: boolean }) {
  const { language, setLanguage } = useLanguage();
  return <div className={`language-switcher${compact ? ' is-compact-switcher' : ''}`} role="group" aria-label="Language / Idioma">
    <button type="button" lang="en" aria-label={compact ? 'EN, English' : undefined} aria-pressed={language === 'en'} onClick={() => setLanguage('en')}>{flags && <LanguageFlag language="en" />}{compact ? 'EN' : 'English'}</button>
    <span aria-hidden="true">/</span>
    <button type="button" lang="es" aria-label={compact ? 'ES, Español' : undefined} aria-pressed={language === 'es'} onClick={() => setLanguage('es')}>{flags && <LanguageFlag language="es" />}{compact ? 'ES' : 'Español'}</button>
  </div>;
}

export function HeaderLanguageToggle() {
  const { language, setLanguage } = useLanguage();
  return <button type="button" className="header-language-toggle" lang={language === 'en' ? 'es' : 'en'} aria-label={language === 'en' ? 'ES, ver el sitio en español' : 'EN, view the website in English'} onClick={() => setLanguage(language === 'en' ? 'es' : 'en')}><LanguageFlag language={language === 'en' ? 'es' : 'en'} />{language === 'en' ? 'ES' : 'EN'}</button>;
}
