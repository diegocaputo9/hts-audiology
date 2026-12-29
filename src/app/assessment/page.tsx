import type { Metadata } from 'next';
import { pageUrl } from '@/lib/site';
import { Assessment } from '@/components/assessment';
export const metadata: Metadata = { title: 'Private tinnitus check in', description: 'A private, original five question reflection on the past week. No signup, no saved answers, and a printable summary for your next visit.', alternates: { canonical: pageUrl('/assessment/') } };
export default function AssessmentPage() { return <Assessment />; }
