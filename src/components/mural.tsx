import type { ReactNode } from 'react';
import { publicAsset } from '@/lib/public-asset';

/**
 * Original artwork inspired by the wall painting behind the team headshots.
 * Decorative only: hidden from screen readers, never moves, never sits under text.
 */
const topWave = 'M0,85 C180,10 420,25 690,92 S1180,167 1440,60';
const bottomWave = 'M1440,100 C1230,170 980,173 720,120 S260,40 0,140';
const lines = [20, 35, 50, 65];

function Edge({ side, layer, children }: { side: 'top' | 'bottom'; layer: 'back' | 'front'; children: ReactNode }) {
  return <svg className={`mural-edge mural-edge-${side} mural-${layer}`} viewBox={side === 'top' ? '0 0 1440 220' : '0 0 1440 195'} preserveAspectRatio="none" aria-hidden="true" focusable="false">{children}</svg>;
}

/** Curved top and bottom borders with thin lines, for a section with the class `mural-band`. */
export function MuralEdges() {
  return <>
    <Edge side="top" layer="back">
      <path className="mural-paper" d={`${topWave} V0 H0Z`} />
      <path className="mural-ribbon mural-aqua" d={topWave} transform="translate(0 -15)" />
      <path className="mural-ribbon mural-navy" d={topWave} transform="translate(0 -4.5)" />
      {lines.map((shift, index) => <path key={shift} className={`mural-line ${index % 2 ? 'mural-aqua' : 'mural-pink'}`} d={topWave} transform={`translate(0 ${shift})`} />)}
    </Edge>
    <Edge side="bottom" layer="back">
      {lines.map((shift, index) => <path key={shift} className={`mural-line ${index % 2 ? 'mural-aqua' : 'mural-pink'}`} d={bottomWave} transform={`translate(0 ${-shift})`} />)}
    </Edge>
    <Edge side="bottom" layer="front">
      <path className="mural-paper" d={`${bottomWave} V195 H1440Z`} />
      <path className="mural-ribbon mural-aqua" d={bottomWave} transform="translate(0 15)" />
      <path className="mural-ribbon mural-navy" d={bottomWave} transform="translate(0 4.5)" />
    </Edge>
    <img className="mural-corner" src={publicAsset('/images/mural/leaves-right.webp')} alt="" width="400" height="480" loading="lazy" />
  </>;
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
