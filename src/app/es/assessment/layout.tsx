import { PageData } from '@/components/page-data';

export default function CheckInLayout({ children }: { children: React.ReactNode }) {
  return <>{children}<PageData slug="assessment" language="es" /></>;
}
