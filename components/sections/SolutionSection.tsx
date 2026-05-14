'use client';

import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { useTranslations } from 'next-intl';

type Node = { key: string; title: string; body: string };

const RADIUS = 160;
const NODE_COUNT = 6;

function nodePos(i: number) {
  const angle = -Math.PI / 2 + (i / NODE_COUNT) * Math.PI * 2;
  return { x: Math.cos(angle) * RADIUS, y: Math.sin(angle) * RADIUS };
}

export function SolutionSection() {
  const t = useTranslations('solution');
  const nodes = t.raw('items') as Node[];

  const wrap = useRef<HTMLElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      if (!wrap.current) return;
      gsap.registerPlugin(ScrollTrigger);

      const nodeEls = gsap.utils.toArray<HTMLElement>('[data-solution-node]', inner.current!);
      const lineEls = gsap.utils.toArray<SVGLineElement>('[data-solution-line]', inner.current!);
      const centerEl = inner.current!.querySelector<HTMLElement>('[data-solution-center]');

      nodeEls.forEach((el) => gsap.set(el, { scale: 0, opacity: 0, transformOrigin: '50% 50%' }));
      lineEls.forEach((el) => gsap.set(el, { opacity: 0.1 }));
      if (centerEl) gsap.set(centerEl, { scale: 0.6, opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrap.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.6,
          onUpdate: (self) => {
            const i = Math.min(nodes.length - 1, Math.floor(self.progress * nodes.length));
            setActive(i);
          },
        },
      });

      tl.to(centerEl, { scale: 1, opacity: 1, duration: 0.6, ease: 'back.out(1.6)' }, 0);

      nodeEls.forEach((el, i) => {
        const at = 0.6 + i * 0.9;
        tl.to(el, { scale: 1, opacity: 1, duration: 0.7, ease: 'back.out(1.8)' }, at);
        if (lineEls[i]) {
          tl.to(lineEls[i], { opacity: 0.6, duration: 0.4 }, at);
        }
      });

      return () => {
        ScrollTrigger.getAll().forEach((st) => {
          if (st.trigger === wrap.current) st.kill();
        });
      };
    },
    { scope: wrap, dependencies: [nodes.length] },
  );

  return (
    <section
      id="solucao"
      ref={wrap}
      className="relative"
      style={{ height: '400vh' }}
      aria-labelledby="solution-heading"
    >
      <div
        ref={inner}
        className="sticky-wrap sticky top-0 h-screen w-full overflow-hidden"
        style={{
          background:
            'linear-gradient(135deg, #061020 0%, #0A1628 50%, #0A2420 100%)',
        }}
      >
        <div className="mx-auto max-w-7xl h-full px-6 md:px-10 grid md:grid-cols-2 items-center gap-12">
          <div className="relative h-[420px] md:h-[520px] flex items-center justify-center">
            <svg
              viewBox="-260 -260 520 520"
              className="absolute inset-0 w-full h-full"
              aria-hidden="true"
            >
              {nodes.map((_, i) => {
                const p = nodePos(i);
                return (
                  <line
                    key={`line-${i}`}
                    data-solution-line
                    x1="0"
                    y1="0"
                    x2={p.x}
                    y2={p.y}
                    stroke="#00B4A6"
                    strokeWidth="1"
                    strokeDasharray="4 6"
                  />
                );
              })}
              <circle cx="0" cy="0" r="240" fill="none" stroke="rgba(0,180,166,0.08)" />
              <circle cx="0" cy="0" r="180" fill="none" stroke="rgba(0,180,166,0.06)" />
            </svg>

            <div
              data-solution-center
              className="relative w-28 h-28 md:w-32 md:h-32 rounded-full flex items-center justify-center font-heading font-bold text-white text-lg md:text-xl shadow-[0_0_60px_-5px_rgba(0,180,166,0.55)]"
              style={{
                background:
                  'radial-gradient(circle, #00B4A6 0%, #007A72 70%)',
              }}
            >
              {t('center')}
            </div>

            {nodes.map((n, i) => {
              const p = nodePos(i);
              const isActive = i === active;
              return (
                <div
                  key={n.key}
                  data-solution-node
                  className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-3 py-2 rounded-full border text-xs md:text-sm font-medium whitespace-nowrap transition-colors duration-300 ${
                    isActive
                      ? 'bg-teal text-darker border-teal'
                      : 'bg-dark/80 text-white/80 border-white/15'
                  }`}
                  style={{
                    transform: `translate(calc(${p.x}px - 50%), calc(${p.y}px - 50%))`,
                    willChange: 'transform, opacity',
                  }}
                >
                  {n.key}
                </div>
              );
            })}
          </div>

          <div className="relative min-h-[300px]">
            <p className="text-teal text-xs tracking-[0.3em] uppercase mb-3">{t('label')}</p>
            <h2
              id="solution-heading"
              className="font-heading text-3xl md:text-4xl text-white leading-tight mb-8"
            >
              {t('headline')}
            </h2>

            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
              >
                <span className="inline-block px-3 py-1 rounded-full border border-teal/40 text-teal text-xs font-medium">
                  {nodes[active]?.key}
                </span>
                <h3 className="mt-4 font-heading text-2xl md:text-3xl text-white">
                  {nodes[active]?.title}
                </h3>
                <p className="mt-3 text-white/65 text-base md:text-lg max-w-md leading-relaxed">
                  {nodes[active]?.body}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex gap-1.5" aria-hidden="true">
              {nodes.map((_, i) => (
                <span
                  key={i}
                  className={`h-1 rounded-full transition-all duration-300 ${
                    i === active ? 'w-8 bg-teal' : 'w-4 bg-white/15'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
