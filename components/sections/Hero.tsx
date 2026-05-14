'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/Button';

export function Hero() {
  const t = useTranslations('hero');
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('[data-hero="title"]', { y: 80, opacity: 0, duration: 1 })
        .from('[data-hero="subtitle"]', { y: 40, opacity: 0, duration: 0.8 }, '-=0.5')
        .from('[data-hero="cta"]', {
          y: 20,
          opacity: 0,
          duration: 0.6,
          stagger: 0.12,
        }, '-=0.4');
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-dark"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="mesh-blob mesh-blob-a animate-mesh-a" />
        <div className="mesh-blob mesh-blob-b animate-mesh-b" />
        <div className="mesh-blob mesh-blob-c" />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle at 50% 100%, rgba(0,180,166,0.15), transparent 50%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-6 md:px-10 text-center">
        <h1
          data-hero="title"
          className="font-heading font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05] text-white"
        >
          {t('titleBefore')}{' '}
          <span className="text-teal">{t('titleAccent')}</span>
        </h1>
        <p
          data-hero="subtitle"
          className="mt-6 text-base md:text-xl text-white/70 max-w-3xl mx-auto"
        >
          {t('subtitle')}
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <span data-hero="cta">
            <Button href="#contato" variant="primary">
              {t('ctaPrimary')} →
            </Button>
          </span>
          <span data-hero="cta">
            <Button href="#cases" variant="ghost">
              {t('ctaSecondary')}
            </Button>
          </span>
        </div>
      </div>

      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/30 text-xs tracking-widest"
        aria-hidden="true"
      >
        <span className="block animate-pulse-soft">SCROLL</span>
      </div>
    </section>
  );
}
