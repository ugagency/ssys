'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useTranslations } from 'next-intl';

export function CaseSection() {
  const t = useTranslations('case');
  const metrics = t.raw('metrics') as string[];

  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section
      id="cases"
      ref={ref}
      className="relative h-screen w-full overflow-hidden bg-darker flex items-center"
    >
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 50%, rgba(0,180,166,0.18), transparent 50%), radial-gradient(circle at 80% 20%, rgba(0,180,166,0.12), transparent 50%)',
        }}
        aria-hidden="true"
      />

      <motion.div
        style={{ y, willChange: 'transform' }}
        className="relative z-10 mx-auto max-w-6xl px-6 md:px-10 w-full"
      >
        <motion.span
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-teal/40 bg-teal/10 text-teal text-xs md:text-sm font-medium mb-6"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-teal" />
          {t('badge')}
        </motion.span>

        <h2 className="font-heading text-3xl md:text-5xl lg:text-6xl text-white leading-tight max-w-4xl">
          {t('titleBefore')}{' '}
          <span className="text-teal">{t('titleAccent')}</span>
        </h2>

        <div className="mt-12 md:mt-16 grid sm:grid-cols-3 gap-6">
          {metrics.map((m, i) => (
            <div
              key={i}
              className="rounded-xl border border-white/10 bg-dark/40 p-6 backdrop-blur-sm"
            >
              <p className="font-heading text-xl md:text-2xl text-white leading-snug">
                {m}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
