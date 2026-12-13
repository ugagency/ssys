'use client';

import { useEffect, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Logo } from '@/components/icons/Logo';
import { Button } from '@/components/ui/Button';

export function Navbar() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const altLocale = locale === 'pt' ? 'en' : 'pt';
  const altHref = altLocale === 'pt' ? '/' : `/${altLocale}`;
  const homeHref = locale === 'pt' ? '/' : `/${locale}`;
  const prefix = locale === 'pt' ? '' : `/${locale}`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,backdrop-filter,border-color] duration-300 ${
        scrolled
          ? 'bg-dark/90 backdrop-blur-md border-b border-white/10'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav className="mx-auto max-w-7xl px-6 md:px-10 h-16 md:h-20 flex items-center justify-between">
        <a href={homeHref} className="flex items-center" aria-label="SSYS — Home">
          <Logo />
        </a>

        <ul className="hidden md:flex items-center gap-8 text-sm text-white/80">
          <li>
            <a className="hover:text-teal transition" href={`${homeHref}#solucao`}>
              {t('services')}
            </a>
          </li>
          <li>
            <a className="hover:text-teal transition" href={`${prefix}/produtos`}>
              {t('products')}
            </a>
          </li>
          <li>
            <a className="hover:text-teal transition" href={`${prefix}/cases`}>
              {t('cases')}
            </a>
          </li>
          <li>
            <a className="hover:text-teal transition" href={`${homeHref}#sobre`}>
              {t('about')}
            </a>
          </li>
        </ul>

        <div className="flex items-center gap-3 md:gap-5">
          <div className="hidden sm:flex items-center text-xs text-white/60">
            <a
              href={locale === 'pt' ? '/' : '/'}
              className={`px-1.5 ${locale === 'pt' ? 'text-teal' : 'hover:text-white'}`}
              aria-current={locale === 'pt' ? 'true' : undefined}
            >
              PT
            </a>
            <span className="text-white/20">|</span>
            <a
              href={altLocale === 'en' ? '/en' : '/'}
              className={`px-1.5 ${locale === 'en' ? 'text-teal' : 'hover:text-white'}`}
              aria-current={locale === 'en' ? 'true' : undefined}
            >
              EN
            </a>
          </div>
          <Button href={`${homeHref}#contato`} variant="primary" className="!py-2 !px-4 text-sm">
            {t('cta')} →
          </Button>
        </div>
      </nav>
    </header>
  );
}
