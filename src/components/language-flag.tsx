import type { Language } from '@/lib/i18n/translate';

const stripes = [0, 2, 4, 6, 8, 10, 12];
const stars = [0, 1, 2, 3].flatMap(row => [0, 1, 2, 3, 4].map(column => [1.4 + column * 2.1, 1.5 + row * 2.2]));

/** Small drawn flags, because Windows shows letters in place of flag emoji. Decoration only: the letters beside them name the language. */
export function LanguageFlag({ language }: { language: Language }) {
  return <svg className="language-flag" viewBox="0 0 27 18" aria-hidden="true" focusable="false">
    <path fill="#fff" d="M0 0h27v18H0z" />
    {language === 'es' ? <>
      <path fill="#006847" d="M0 0h9v18H0z" /><path fill="#ce1126" d="M18 0h9v18h-9z" />
      <path fill="none" stroke="#5b8a3a" d="M10.800 9.600a2.800 2.800 0 0 0 5.400 0" />
      <path fill="#8a5a2b" d="M12.500 6.200c1.500-.9 2.900 0 2.700 1.500-.1 1.200-.9 2-1.700 2.600-.9-.5-1.700-1.300-1.700-2.300 0-.7.300-1.300.700-1.800z" />
    </> : <>
      {stripes.map(row => <path key={row} fill="#b22234" d={`M0 ${(row * 18 / 13).toFixed(2)}h27v1.385H0z`} />)}
      <path fill="#3c3b6e" d="M0 0h11.200v9.690H0z" />
      {stars.map(([x, y]) => <circle key={`${x} ${y}`} cx={x.toFixed(1)} cy={y.toFixed(1)} r=".55" fill="#fff" />)}
    </>}
  </svg>;
}
