import type { Metadata } from 'next';
import { useTranslations } from 'next-intl';
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import { PageCta, PageShell } from '@/components/sections/PageShell';

type Case = {
  sector: string;
  title: string;
  problem: string;
  delivered: string[];
  result: string[];
  linkLabel?: string;
  href?: string;
};

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'casesPage' });
  return { title: t('metaTitle'), description: t('intro') };
}

export default function CasesPage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  const t = useTranslations('casesPage');
  const items = t.raw('items') as Case[];
  const prefix = locale === 'pt' ? '' : `/${locale}`;

  return (
    <PageShell label={t('label')} title={t('title')} intro={t('intro')}>
      <section className="mx-auto max-w-7xl px-6 md:px-10 pb-16 space-y-8">
        {items.map((c, i) => (
          <article key={c.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-7 md:p-10">
            <p className="text-teal text-sm font-medium">
              {String(i + 1).padStart(2, '0')} · {c.sector}
            </p>
            <h2 className="mt-2 font-heading text-2xl md:text-4xl text-white">{c.title}</h2>
            <div className="mt-8 grid gap-8 md:grid-cols-3">
              <div>
                <h3 className="text-white/50 text-xs tracking-[0.2em] uppercase mb-3">{t('problemLabel')}</h3>
                <p className="text-white/75 leading-relaxed">{c.problem}</p>
              </div>
              <div>
                <h3 className="text-white/50 text-xs tracking-[0.2em] uppercase mb-3">{t('deliveredLabel')}</h3>
                <ul className="space-y-2 text-white/75">
                  {c.delivered.map((d) => (
                    <li key={d} className="flex items-start gap-2">
                      <span className="mt-2 inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-teal" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-white/50 text-xs tracking-[0.2em] uppercase mb-3">{t('resultLabel')}</h3>
                <ul className="space-y-2 text-white">
                  {c.result.map((r) => (
                    <li key={r} className="flex items-start gap-2">
                      <span className="mt-2 inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-teal" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            {c.href && c.linkLabel && (
              <a
                href={`${prefix}${c.href}`}
                className="mt-8 inline-block text-teal underline-offset-4 hover:underline"
              >
                {c.linkLabel} →
              </a>
            )}
          </article>
        ))}
        <p className="text-white/50 text-sm max-w-3xl">{t('note')}</p>
      </section>
      <PageCta
        title={t('ctaTitle')}
        whatsLabel={t('ctaWhats')}
        secondaryLabel={t('ctaProducts')}
        secondaryHref={`${prefix}/produtos`}
      />
    </PageShell>
  );
}
