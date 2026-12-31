import type { Metadata } from 'next';
import { describeCheckIn } from '@/lib/page-info';
import { Assessment } from '@/components/assessment';
export const metadata: Metadata = describeCheckIn();
export default function AssessmentPage() { return <Assessment />; }
