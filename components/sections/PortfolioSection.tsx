'use client';

import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTranslations } from 'next-intl';

type Card = { title: string; body: string; bullets: string[] };

const BG_IMAGE = '/portfolio/bg.png';

export function PortfolioSection() {
  const t = useTranslations('portfolio');
  const cards = t.raw('cards') as Card[];

  const wrap = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      if (!wrap.current) return;
      gsap.registerPlugin(ScrollTrigger);

      ScrollTrigger.create({
        trigger: wrap.current,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          const i = Math.min(cards.length - 1, Math.floor(self.progress * cards.length));
          setActive(i);
        },
      });

      return () => {
        ScrollTrigger.getAll().forEach((st) => {
          if (st.trigger === wrap.current) st.kill();
        });
      };
    },
    { scope: wrap, dependencies: [cards.length] },
  );

  return (
    <section
      ref={wrap}
      className="relative"
      style={{ height: '300vh' }}
      aria-labelledby="portfolio-heading"
    >
      <div className="sticky-wrap sticky top-0 h-screen w-full overflow-hidden bg-dark flex items-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={BG_IMAGE}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.display = 'none';
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(10,22,40,0.72) 0%, rgba(10,22,40,0.5) 45%, rgba(6,16,32,0.85) 100%)',
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10 w-full">
          <div className="text-center mb-10 md:mb-14">
            <p className="text-teal text-xs tracking-[0.3em] uppercase mb-3">
              {t('label')}
            </p>
            <h2
              id="portfolio-heading"
              className="font-heading text-3xl md:text-5xl text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.55)]"
            >
              {t('label')}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {cards.map((card, i) => {
              const isActive = i === active;
              return (
                <article
                  key={card.title}
                  className={`relative rounded-2xl border p-7 md:p-8 transition-all duration-500 ease-out backdrop-blur-sm ${
                    isActive
                      ? 'border-teal bg-white scale-[1.04] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.45)]'
                      : 'border-white/40 bg-white/75 scale-100 opacity-80'
                  }`}
                  style={{ willChange: 'transform' }}
                  aria-current={isActive ? 'true' : undefined}
                >
                  <span
                    className={`block font-heading font-bold text-2xl md:text-3xl mb-3 ${
                      isActive ? 'text-teal' : 'text-neutral-500'
                    }`}
                  >
                    0{i + 1}
                  </span>
                  <h3 className="font-heading text-xl md:text-2xl text-neutral-900 mb-3">
                    {card.title}
                  </h3>
                  <p className="text-neutral-700 text-sm md:text-base leading-relaxed">
                    {card.body}
                  </p>
                  <ul className="mt-6 space-y-2 text-sm">
                    {card.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-neutral-700">
                        <span className="mt-2 inline-block h-1.5 w-1.5 rounded-full bg-teal flex-shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>

          <div className="mt-10 flex justify-center gap-1.5" aria-hidden="true">
            {cards.map((_, i) => (
              <span
                key={i}
                className={`h-1 rounded-full transition-all duration-300 ${
                  i === active ? 'w-10 bg-teal' : 'w-4 bg-white/30'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
