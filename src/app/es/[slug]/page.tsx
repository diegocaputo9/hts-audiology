import type { Metadata } from 'next';
import { describePage } from '@/lib/page-info';

export { default, generateStaticParams } from '../../[slug]/page';
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { return describePage((await params).slug, 'es'); }
