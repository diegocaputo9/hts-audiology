import { PageData } from '@/components/page-data';

export default async function PageLayout({ children, params }: { children: React.ReactNode; params: Promise<{ slug: string }> }) {
  return <>{children}<PageData slug={(await params).slug} language="en" /></>;
}
