import spanish from './es.json';

const dictionary: Record<string, string> = spanish;
const lowerKeys = new Map(Object.keys(dictionary).map(key => [key.toLowerCase(), key]));
export type Language = 'en' | 'es';
export function translateText(text: string, language: Language): string {
  if (language === 'en' || !/[A-Za-z]/.test(text)) return text;
  const key = text.replace(/\s+/g, ' ').trim();
  const found = dictionary[key] ?? dictionary[lowerKeys.get(key.toLowerCase()) || ''];
  let result = found;
  if (!result) {
    const rating = key.match(/^(.*): (\d+) out of 10$/);
    const value = key.match(/^(\d+) out of 10(?:, (.*))?$/);
    const highest = key.match(/^Your highest rating was (\d+) out of 10, in (.+)\. Start by sharing what these areas have been like for you\.$/);
    const google = key.match(/^View (\d+) Google reviews, rated ([\d.]+) out of 5, as of (.+) \(opens in a new tab\)$/);
    if (rating) result = `${translateText(rating[1], language)}: ${rating[2]} de 10`;
    else if (value) result = `${value[1]} de 10${value[2] ? `, ${translateText(value[2], language)}` : ''}`;
    else if (highest) result = `Su valoración más alta fue ${highest[1]} de 10, en ${highest[2].split(', ').map(area => translateText(area, language)).join(', ')}. Comience por compartir cómo han sido estas áreas para usted.`;
    else if (google) result = `Ver ${google[1]} reseñas de Google, con ${google[2]} de 5, a ${translateText(google[3], language)} (se abre en una pestaña nueva)`;
    else if (/^(Sunday|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|January|February|March|April|May|June|July|August|September|October|November|December)(,| )/.test(key)) {
      const clean = key.replace(/, clinic closed$/, '').replace(/, past date$/, '');
      // Safari cannot read "December 2026" without a day.
      const date = new Date(clean.replace(/^([A-Z][a-z]+) (\d{4})$/, '$1 1, $2'));
      if (!Number.isNaN(date.getTime())) {
        const monthOnly = /^(January|February|March|April|May|June|July|August|September|October|November|December) \d{4}$/.test(clean);
        result = date.toLocaleDateString('es-US', monthOnly ? { month:'long', year:'numeric' } : { weekday:'long', month:'long', day:'numeric', ...( /\d{4}/.test(clean) ? { year:'numeric' as const } : {}) });
        if (key.endsWith(', clinic closed')) result += ', clínica cerrada';
        if (key.endsWith(', past date')) result += ', fecha pasada';
      }
    }
  }
  if (!result) return text;
  if (/^[a-z]/.test(key) && lowerKeys.has(key.toLowerCase()) && !dictionary[key]) result = result[0].toLocaleLowerCase('es') + result.slice(1);
  return `${/^\s/.test(text) ? ' ' : ''}${result}${/\s$/.test(text) ? ' ' : ''}`;
}
