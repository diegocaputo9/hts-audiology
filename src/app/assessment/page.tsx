import type { Metadata } from 'next';
import { pageUrl, shareCard } from '@/lib/site';
import { Assessment } from '@/components/assessment';
const title = 'Private tinnitus check in';
const description = 'A private, original five question reflection on the past week. No signup, no saved answers, and a printable summary for your next visit.';
export const metadata: Metadata = { title, description, ...shareCard(title, description, '/assessment/'), alternates: { canonical: pageUrl('/assessment/') } };
export default function AssessmentPage() { return <Assessment />; }
