import type { Metadata } from 'next';
import { useTranslations } from 'next-intl';
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import { PageCta, PageShell } from '@/components/sections/PageShell';

type Product = { name: string; stage: string; body: string; linkLabel?: string; href?: string };
type Step = { title: string; body: string };

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'productsPage' });
  return { title: t('metaTitle'), description: t('intro') };
}

export default function ProductsPage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  const t = useTranslations('productsPage');
  const items = t.raw('items') as Product[];
  const how = t.raw('how') as Step[];
  const prefix = locale === 'pt' ? '' : `/${locale}`;

  return (
    <PageShell label={t('label')} title={t('title')} intro={t('intro')}>
      <section className="mx-auto max-w-7xl px-6 md:px-10 pb-16">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((p) => (
            <article
              key={p.name}
              className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition hover:border-teal/60"
            >
              <span className="self-start rounded-full border border-teal/40 bg-teal/10 px-3 py-1 text-xs font-medium text-teal">
                {p.stage}
              </span>
              <h2 className="mt-4 font-heading text-xl md:text-2xl text-white">{p.name}</h2>
              <p className="mt-3 text-white/70 leading-relaxed">{p.body}</p>
              {p.href && p.linkLabel && (
                <a
                  href={`${prefix}${p.href}`}
                  className="mt-6 inline-block text-teal underline-offset-4 hover:underline"
                >
                  {p.linkLabel} →
                </a>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 md:px-10 pb-16">
        <h2 className="font-heading text-2xl md:text-4xl text-white">{t('howTitle')}</h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-3">
          {how.map((s, i) => (
            <li key={s.title} className="rounded-2xl border border-white/10 p-7">
              <span className="font-heading text-2xl font-bold text-teal">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-3 font-heading text-xl text-white">{s.title}</h3>
              <p className="mt-2 text-white/70 leading-relaxed">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <PageCta
        title={t('ctaTitle')}
        whatsLabel={t('ctaWhats')}
        secondaryLabel={t('ctaCases')}
        secondaryHref={`${prefix}/cases`}
      />
    </PageShell>
  );
}
