import type { ReactNode } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export const WHATSAPP_URL =
  'https://wa.me/5531992650324?text=' +
  encodeURIComponent('Oi, vi o site da SSYS e quero conversar.');

export function PageShell({
  label,
  title,
  intro,
  children,
}: {
  label: string;
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main className="bg-dark">
        <section className="mx-auto max-w-7xl px-6 md:px-10 pt-32 md:pt-40 pb-12">
          <p className="text-teal text-xs tracking-[0.3em] uppercase mb-3">{label}</p>
          <h1 className="font-heading font-bold text-4xl md:text-6xl text-white leading-tight max-w-4xl">
            {title}
          </h1>
          <p className="mt-6 text-white/70 text-base md:text-xl leading-relaxed max-w-3xl">{intro}</p>
        </section>
        {children}
      </main>
      <Footer />
    </>
  );
}

export function PageCta({
  title,
  whatsLabel,
  secondaryLabel,
  secondaryHref,
}: {
  title: string;
  whatsLabel: string;
  secondaryLabel: string;
  secondaryHref: string;
}) {
  return (
    <section className="mx-auto max-w-7xl px-6 md:px-10 pb-24 md:pb-32">
      <div className="rounded-2xl border border-teal/30 bg-teal/10 p-8 md:p-12">
        <h2 className="font-heading text-2xl md:text-4xl text-white">{title}</h2>
        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-teal px-6 py-3 font-medium text-darker transition hover:bg-teal/90"
          >
            {whatsLabel} →
          </a>
          <a
            href={secondaryHref}
            className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 font-medium text-white transition hover:border-teal hover:text-teal"
          >
            {secondaryLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
