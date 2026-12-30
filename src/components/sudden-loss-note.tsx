import { T } from '@/components/language';
import { TriangleAlert } from 'lucide-react';
import { suddenLossWarning } from '@/lib/clinic';

export function SuddenLossNote() {
  return <p className="sudden-loss-note"><TriangleAlert size={20} aria-hidden="true" /><span><T>{suddenLossWarning}</T></span></p>;
}
