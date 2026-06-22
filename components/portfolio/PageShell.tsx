import { type ReactNode } from 'react';

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <section className="relative min-h-screen px-6 pb-20 pt-32 sm:px-10 sm:pt-40 lg:px-16">
      <div className="mx-auto max-w-7xl">{children}</div>
    </section>
  );
}
