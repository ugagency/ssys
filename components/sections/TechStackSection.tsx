'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';

export function TechStackSection() {
  const t = useTranslations('tech');
  const items = t.raw('items') as string[];

  return (
    <section className="relative bg-white py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="text-center mb-12 md:mb-16">
          <p className="text-teal text-xs tracking-[0.3em] uppercase mb-3">
            {t('label')}
          </p>
          <h2 className="font-heading text-3xl md:text-4xl text-neutral-900">
            {t('label')}
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3 md:gap-4">
          {items.map((name, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: i * 0.05, ease: 'easeOut' }}
              className="group rounded-xl border border-neutral-200 bg-white p-4 md:p-5 text-center cursor-default hover:border-teal hover:text-teal hover:scale-110 hover:shadow-md transition-all duration-300"
              style={{ willChange: 'transform' }}
            >
              <span className="font-medium text-sm md:text-base text-neutral-700 group-hover:text-teal">
                {name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
