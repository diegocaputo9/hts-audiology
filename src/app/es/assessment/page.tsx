import type { Metadata } from 'next';
import { describeCheckIn } from '@/lib/page-info';

export { default } from '../../assessment/page';
export const metadata: Metadata = describeCheckIn('es');
