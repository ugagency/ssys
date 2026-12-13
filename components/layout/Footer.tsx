import { useTranslations, useLocale } from 'next-intl';
import { Logo } from '@/components/icons/Logo';

export function Footer() {
  const t = useTranslations();
  const locale = useLocale();
  const altLocale = locale === 'pt' ? 'en' : 'pt';
  const altHref = altLocale === 'en' ? '/en' : '/';
  const homeHref = locale === 'pt' ? '/' : `/${locale}`;
  const prefix = locale === 'pt' ? '' : `/${locale}`;

  return (
    <footer id="sobre" className="bg-darker border-t border-white/5">
      <div className="mx-auto max-w-7xl px-6 md:px-10 py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-4 text-white/60 max-w-sm">{t('footer.tagline')}</p>
          <div className="mt-6 flex gap-4 text-white/50">
            <a
              href="https://www.linkedin.com/company/sparks"
              aria-label="LinkedIn"
              className="hover:text-teal transition"
              rel="noopener noreferrer"
              target="_blank"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.37V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.59 0 4.26 2.36 4.26 5.43v6.31zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/ssys.oficial/"
              aria-label="Instagram"
              className="hover:text-teal transition"
              rel="noopener noreferrer"
              target="_blank"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16zm0 1.96c-3.15 0-3.5.01-4.74.07-1.08.05-1.67.23-2.06.38-.52.2-.89.44-1.28.83-.39.39-.63.76-.83 1.28-.15.39-.33.98-.38 2.06-.06 1.24-.07 1.59-.07 4.74s.01 3.5.07 4.74c.05 1.08.23 1.67.38 2.06.2.52.44.89.83 1.28.39.39.76.63 1.28.83.39.15.98.33 2.06.38 1.24.06 1.59.07 4.74.07s3.5-.01 4.74-.07c1.08-.05 1.67-.23 2.06-.38.52-.2.89-.44 1.28-.83.39-.39.63-.76.83-1.28.15-.39.33-.98.38-2.06.06-1.24.07-1.59.07-4.74s-.01-3.5-.07-4.74c-.05-1.08-.23-1.67-.38-2.06a3.43 3.43 0 0 0-.83-1.28 3.43 3.43 0 0 0-1.28-.83c-.39-.15-.98-.33-2.06-.38-1.24-.06-1.59-.07-4.74-.07zm0 3.34a4.54 4.54 0 1 1 0 9.08 4.54 4.54 0 0 1 0-9.08zm0 7.49a2.95 2.95 0 1 0 0-5.9 2.95 2.95 0 0 0 0 5.9zm5.77-7.69a1.06 1.06 0 1 1-2.12 0 1.06 1.06 0 0 1 2.12 0z" />
              </svg>
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-medium mb-4">{t('footer.linksHeading')}</h4>
          <ul className="space-y-2 text-white/60 text-sm">
            <li>
              <a href={`${homeHref}#solucao`} className="hover:text-teal transition">
                {t('nav.services')}
              </a>
            </li>
            <li>
              <a href={`${prefix}/produtos`} className="hover:text-teal transition">
                {t('nav.products')}
              </a>
            </li>
            <li>
              <a href={`${prefix}/cases`} className="hover:text-teal transition">
                {t('nav.cases')}
              </a>
            </li>
            <li>
              <a href={`${homeHref}#sobre`} className="hover:text-teal transition">
                {t('nav.about')}
              </a>
            </li>
            <li>
              <a href={`${homeHref}#contato`} className="hover:text-teal transition">
                {t('nav.cta')}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-medium mb-4">{t('footer.contactHeading')}</h4>
          <p className="text-white/60 text-sm">{t('contact.address')}</p>
          <a
            href={`mailto:${t('contact.email')}`}
            className="block mt-2 text-white/60 hover:text-teal transition text-sm"
          >
            {t('contact.email')}
          </a>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="mx-auto max-w-7xl px-6 md:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <span>{t('footer.copyright')}</span>
          <div className="flex items-center gap-2">
            <a
              href="/"
              className={locale === 'pt' ? 'text-teal' : 'hover:text-white'}
              aria-current={locale === 'pt' ? 'true' : undefined}
            >
              PT
            </a>
            <span className="text-white/20">|</span>
            <a
              href="/en"
              className={locale === 'en' ? 'text-teal' : 'hover:text-white'}
              aria-current={locale === 'en' ? 'true' : undefined}
            >
              EN
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
