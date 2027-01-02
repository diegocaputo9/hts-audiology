'use client';
import { useLanguage } from '@/components/language';
import { suddenLossWarning } from '@/lib/clinic';

/** Dr. Melton's approved warning, word for word. Plain type only: no card, tint, symbol or side line (Diego, January 2, 2027). */
export function SuddenLossNote() {
  const { t } = useLanguage();
  const [, sign, action] = t(suddenLossWarning).match(/^(.*[.!?])\s+([^.!?]+[.!?])$/) ?? [, '', t(suddenLossWarning)];
  return <p className="sudden-loss-note">{sign} <strong>{action}</strong></p>;
}
