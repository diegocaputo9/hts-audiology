import type { ReactNode } from 'react';
import { publicAsset } from '@/lib/public-asset';

/**
 * Original artwork inspired by the wall painting behind the team headshots.
 * Decorative only: hidden from screen readers, never moves, never sits under text.
 */
// The painted files in public/images/mural follow these same curves. Change both together.
const topWave = 'M-20,95 L0,85.5 C180,21.7 420,34.5 690,91.4 C960,148.3 1180,155 1440,64 L1460,56';
const bottomWave = 'M-20,142 L0,136 C260,51 460,75 720,119 C980,164 1230,162 1440,102 L1460,96';

/** The white of the next section, cut along the curve. */
function Paper({ side }: { side: 'top' | 'bottom' }) {
  const top = side === 'top';
  return <svg className={`mural-edge mural-edge-${side} mural-${top ? 'back' : 'front'}`} viewBox={top ? '0 0 1440 220' : '0 0 1440 195'} preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <path className="mural-paper" d={top ? `${topWave} V-2 H-20Z` : `${bottomWave} V197 H-20Z`} transform={`translate(0 ${top ? -5 : 5})`} />
  </svg>;
}

/** Hand painted ribbons and lines. Phones get their own drawing so the strokes keep their weight. */
function Brush({ side, name, layer }: { side: 'top' | 'bottom'; name: string; layer: 'back' | 'front' }) {
  return <picture>
    <source media="(max-width: 600px)" srcSet={publicAsset(`/images/mural/${name}-phone.webp`)} />
    <img className={`mural-edge mural-edge-${side} mural-${layer}`} src={publicAsset(`/images/mural/${name}-wide.webp`)} alt="" width="1440" height={side === 'top' ? 220 : 195} loading="lazy" />
  </picture>;
}

/** Curved top and bottom borders with painted lines, for a section with the class `mural-band`. */
export function MuralEdges() {
  return <>
    <Paper side="top" />
    <Brush side="top" name="edge-top" layer="back" />
    <Brush side="bottom" name="lines-bottom" layer="back" />
    <Paper side="bottom" />
    <Brush side="bottom" name="edge-bottom" layer="front" />
    <img className="mural-corner" src={publicAsset('/images/mural/leaves-right.webp')} alt="" width="400" height="480" loading="lazy" />
  </>;
}

/** Painted corner beside a page title. It starts under the header and runs off the right side. */
export function MuralHeading({ art, className = '', children }: { art: 'clarity' | 'sound' | 'peaks' | 'leaf'; className?: string; children: ReactNode }) {
  return <div className="mural-heading"><img className={`mural-heading-art mural-art-${art} ${className}`} src={publicAsset(`/images/mural/header-${art}.webp`)} srcSet={`${publicAsset(`/images/mural/header-${art}-small.webp`)} 640w, ${publicAsset(`/images/mural/header-${art}.webp`)} 1520w`} sizes="(max-width:600px) 52vw, 45vw" alt="" width="1520" height="860" loading={art === 'peaks' ? 'lazy' : undefined} />{children}</div>;
}

/** Curved section with a painted mountain view. The hills rest on the bottom curve. */
export function MuralLandscape({ children }: { children: ReactNode }) {
  return <div className="mural-band mural-home"><Paper side="top" /><Brush side="top" name="edge-top" layer="back" /><Brush side="bottom" name="lines-bottom" layer="back" />
    <img className="mural-landscape" src={publicAsset('/images/mural/landscape.webp')} srcSet={`${publicAsset('/images/mural/landscape-small.webp')} 800w, ${publicAsset('/images/mural/landscape.webp')} 1800w`} sizes="(max-width:800px) 110vw, 60vw" alt="" width="1800" height="860" loading="lazy" />
    <Paper side="bottom" /><Brush side="bottom" name="edge-bottom" layer="front" /><div className="container">{children}</div></div>;
}

/**
 * A few thin painted lines for Tinnitus care. `waves` starts tangled and settles, `lines` is already calm.
 * The white of the page is part of the drawing, on the far side of the navy line.
 */
export function QuietLines({ name }: { name: 'waves' | 'lines' }) {
  const wave = name === 'waves';
  return <picture>
    <source media="(max-width: 600px)" srcSet={publicAsset(`/images/mural/quiet-${name}-phone.webp`)} />
    <img className={`quiet-lines quiet-${name}`} src={publicAsset(`/images/mural/quiet-${name}-wide.webp`)} alt="" width="1452" height={wave ? 170 : 110} loading={wave ? 'eager' : 'lazy'} />
  </picture>;
}

/** Painted curved edge under the top photo of a care page. */
export function MuralHeroEdge() {
  return <><Brush side="bottom" name="lines-bottom" layer="back" /><Paper side="bottom" /><Brush side="bottom" name="edge-bottom" layer="front" /></>;
}

/** Two small painted leaves for one corner of a photo or box. The parent needs `position:relative`. */
export function CornerLeaves() {
  return <img className="corner-leaves" src={publicAsset('/images/mural/leaves-small.webp')} alt="" width="330" height="363" />;
}

/** Quiet lines behind the check in card, tangled on its left and calm on its right. Hidden on phones. */
export function QuietBackdrop() {
  return <picture>
    <source media="(max-width: 900px)" srcSet="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" />
    <img className="quiet-backdrop" src={publicAsset('/images/mural/quiet-check-wide.webp')} alt="" width="1452" height="150" />
  </picture>;
}

/** Small painted spot behind a line symbol. */
export function MuralPatch({ tone, children }: { tone: number; children: ReactNode }) {
  const name = ['aqua', 'pink', 'cobalt', 'green'][tone % 4];
  return <span className={`mural-patch mural-patch-${name}`} style={{ backgroundImage: `url(${publicAsset(`/images/mural/patch-${name}.webp`)})` }} aria-hidden="true">{children}</span>;
}

/** Curved top border only, for a section with the class `mural-cta`. */
export function MuralTop() {
  return <><Paper side="top" /><Brush side="top" name="edge-top" layer="back" /><img className="mural-corner" src={publicAsset('/images/mural/leaves-right.webp')} alt="" width="400" height="480" loading="lazy" /></>;
}

/** Places a cutout portrait in front of the painted shape, with leaves over its lower corner. */
export function MuralPortrait({ children }: { children: ReactNode }) {
  return <div className="mural-portrait">
    <img className="mural-shape" src={publicAsset('/images/mural/portrait.webp')} alt="" width="1160" height="1200" loading="lazy" />
    {children}
    <svg className="mural-hill" viewBox="0 0 390 80" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M0,36 C78,4 164,26 234,48 S343,56 390,26 V80 H0Z" /></svg>
    <img className="mural-leaves" src={publicAsset('/images/mural/leaves-left.webp')} alt="" width="520" height="440" loading="lazy" />
  </div>;
}
