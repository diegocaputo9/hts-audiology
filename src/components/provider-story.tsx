import type { ReactNode } from 'react';

/** Portrait and introduction scroll together with the page on every screen size. */
export function ProviderStory({ children }: { children: ReactNode }) {
  return <div className="container provider-grid provider-story">{children}</div>;
}
