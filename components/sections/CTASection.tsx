'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';

export function CTASection() {
  const t = useTranslations('cta');
  const contact = useTranslations('contact');

  return (
    <section
      id="contato"
      className="relative h-screen w-full flex items-center justify-center overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #00B4A6 0%, #007A72 100%)',
      }}
    >
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 30%, rgba(255,255,255,0.3), transparent 50%), radial-gradient(circle at 80% 70%, rgba(255,255,255,0.2), transparent 50%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-6 md:px-10 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-white leading-tight"
        >
          {t('title')}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-6 text-white/85 text-lg md:text-xl max-w-2xl mx-auto"
        >
          {t('subtitle')}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10"
        >
          <motion.a
            href="#contato"
            whileHover={{
              scale: 1.05,
              boxShadow: '0 0 40px rgba(255,255,255,0.3)',
            }}
            transition={{ type: 'spring', stiffness: 320, damping: 22 }}
            className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-base md:text-lg font-medium"
            style={{ color: '#007A72' }}
          >
            {t('button')} →
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-14 text-white/80 text-sm md:text-base space-y-1"
        >
          <p className="font-medium">{contact('address')}</p>
          <a
            href={`mailto:${contact('email')}`}
            className="inline-block hover:text-white underline-offset-4 hover:underline"
          >
            {contact('email')}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
