'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTranslations } from 'next-intl';

type Item = { number: string; title: string; body: string };

const IMAGES = ['/problem/01.png', '/problem/02.png', '/problem/03.png'];

export function ProblemSection() {
  const t = useTranslations('problem');
  const items = t.raw('items') as Item[];

  const wrap = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!wrap.current || !inner.current) return;
      gsap.registerPlugin(ScrollTrigger);

      const panels = gsap.utils.toArray<HTMLElement>('[data-problem-panel]', inner.current);

      gsap.set(panels[0], { autoAlpha: 1, y: 0 });
      panels.slice(1).forEach((p) => gsap.set(p, { autoAlpha: 0, y: 40 }));

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrap.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.8,
        },
      });

      for (let i = 0; i < panels.length - 1; i++) {
        tl.to(panels[i], { autoAlpha: 0, y: -40, duration: 1 }, i)
          .to(panels[i + 1], { autoAlpha: 1, y: 0, duration: 1 }, i);
      }

      return () => {
        ScrollTrigger.getAll().forEach((st) => {
          if (st.trigger === wrap.current) st.kill();
        });
      };
    },
    { scope: wrap },
  );

  return (
    <section
      ref={wrap}
      className="relative"
      style={{ height: '300vh' }}
      aria-labelledby="problem-heading"
    >
      <h2 id="problem-heading" className="sr-only">
        {t('label')}
      </h2>
      <div
        ref={inner}
        className="sticky-wrap sticky top-0 h-screen w-full overflow-hidden bg-dark"
      >
        <div className="absolute top-10 left-1/2 -translate-x-1/2 text-teal text-xs tracking-[0.3em] uppercase z-20">
          {t('label')}
        </div>

        {items.map((item, i) => (
          <article
            key={item.number}
            data-problem-panel
            className="absolute inset-0"
            aria-hidden={i === 0 ? undefined : 'true'}
            style={{ willChange: 'transform, opacity' }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={IMAGES[i]}
              alt=""
              loading={i === 0 ? 'eager' : 'lazy'}
              className="absolute inset-0 w-full h-full object-cover"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = 'none';
              }}
            />

            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(180deg, rgba(10,22,40,0.78) 0%, rgba(10,22,40,0.55) 40%, rgba(6,16,32,0.85) 100%)',
              }}
              aria-hidden="true"
            />

            <div className="relative z-10 h-full flex items-center justify-center">
              <div className="text-center max-w-4xl px-6 md:px-10">
                <span className="block font-heading text-teal text-7xl md:text-9xl font-bold tabular-nums leading-none drop-shadow-[0_2px_20px_rgba(0,180,166,0.35)]">
                  {item.number}
                </span>
                <h3 className="mt-6 font-heading text-3xl md:text-5xl lg:text-6xl text-white leading-tight drop-shadow-[0_2px_18px_rgba(0,0,0,0.6)]">
                  {item.title}
                </h3>
                <p className="mt-6 text-white/85 text-lg md:text-2xl max-w-3xl mx-auto leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)]">
                  {item.body}
                </p>
              </div>
            </div>
          </article>
        ))}

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-2 z-20" aria-hidden="true">
          {items.map((_, i) => (
            <span key={i} className="h-0.5 w-8 bg-white/25" />
          ))}
        </div>
      </div>
    </section>
  );
}
