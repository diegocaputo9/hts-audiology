'use client';
import { T, useLanguage } from '@/components/language';
import { clinic } from '@/lib/clinic';

/** Only on paper: says whose page this is, since the site header and footer are not printed. */
export function PrintHeader({ title, dated = false }: { title: string; dated?: boolean }) {
  const { language } = useLanguage();
  return <div className="print-header"><strong>{clinic.name}</strong><span>{clinic.phone} · {clinic.address}, {clinic.city}</span><span><T>{title}</T>{dated && ` · ${new Date().toLocaleDateString(language === 'es' ? 'es-US' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' })}`}</span></div>;
}
