/**
 * Keeps the page still when the language changes. English sets the layout: Spanish text that is shorter
 * keeps the English height, and text that needs one more line is set slightly tighter so it fits.
 * Whatever still differs cannot move what the visitor is looking at, because the scroll follows it.
 */
const textBlocks = 'main :is(p,h1,h2,h3,h4,li,dt,dd,summary,blockquote,figcaption,.button,.text-link)';
const held = new Set<HTMLElement>();
let width = 0;

function release() {
  held.forEach(element => ['min-height', 'letter-spacing', 'word-spacing', 'font-size'].forEach(name => element.style.removeProperty(name)));
  held.clear();
}

/** Call right before the language changes. Run the returned function once the new words are in place. */
export function holdLayout(next: 'en' | 'es') {
  const root = document.documentElement;
  const header = document.querySelector('.site-header')?.getBoundingClientRect().bottom || 0;
  const blocks = [...document.querySelectorAll<HTMLElement>(textBlocks)].filter(element => !element.querySelector('p,h1,h2,h3,h4,li,dt,dd') && element.offsetHeight);
  const pressed = document.activeElement instanceof HTMLElement && document.activeElement.closest('main .language-switcher,footer .language-switcher') ? document.activeElement : null;
  const anchor = scrollY < 8 ? null : pressed || blocks.find(element => element.getBoundingClientRect().top >= header && element.getBoundingClientRect().top < innerHeight) || null;
  const anchorTop = anchor?.getBoundingClientRect().top ?? 0;
  const before = new Map(blocks.map(element => [element, element.getBoundingClientRect().height]));
  // The browser's own scroll correction would add to this one.
  root.style.setProperty('overflow-anchor', 'none');
  return () => {
    release();
    if (next === 'es') {
      const tooTall = (list: HTMLElement[]) => list.filter(element => element.isConnected && element.getBoundingClientRect().height > before.get(element)! + 2);
      let tall = tooTall(blocks);
      const normal = new Map(tall.map(element => [element, parseFloat(getComputedStyle(element).fontSize)]));
      // Titles may shrink a little more; reading text never gets tighter than this, for older eyes.
      for (const [spacing, size] of [[-.01, .97], [-.02, .93], [-.02, .89]]) {
        if (!tall.length) break;
        tall.forEach(element => {
          held.add(element);
          if (/^H[1-4]$/.test(element.tagName)) element.style.fontSize = `${normal.get(element)! * size}px`;
          else { element.style.letterSpacing = `${spacing}em`; element.style.wordSpacing = `${spacing * 2}em`; }
        });
        tall = tooTall(tall);
      }
      // No closer fit was found: these read best at their normal size.
      tall.forEach(element => { ['letter-spacing', 'word-spacing', 'font-size'].forEach(name => element.style.removeProperty(name)); held.delete(element); });
      const short = blocks.filter(element => element.isConnected && element.getBoundingClientRect().height < before.get(element)! - 2);
      short.forEach(element => { element.style.minHeight = `${before.get(element)}px`; held.add(element); });
    }
    if (anchor?.isConnected) window.scrollBy({ top: anchor.getBoundingClientRect().top - anchorTop, behavior: 'instant' });
    requestAnimationFrame(() => root.style.removeProperty('overflow-anchor'));
    width = innerWidth;
  };
}

if (typeof window !== 'undefined') window.addEventListener('resize', () => { if (held.size && innerWidth !== width) release(); });
