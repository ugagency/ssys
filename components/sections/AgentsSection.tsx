import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';

type Agent = { name: string; role: string; body: string; cta: string; href: string };

export function AgentsSection() {
  const t = useTranslations('agents');
  const locale = useLocale();
  const items = t.raw('items') as Agent[];
  const prefix = locale === 'pt' ? '' : `/${locale}`;

  return (
    <section
      id="agentes"
      className="relative bg-darker border-y border-white/5 py-24 md:py-32"
      aria-labelledby="agents-heading"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="max-w-3xl">
          <p className="text-teal text-xs tracking-[0.3em] uppercase mb-3">{t('label')}</p>
          <h2 id="agents-heading" className="font-heading text-3xl md:text-5xl text-white leading-tight">
            {t('headline')}
          </h2>
          <p className="mt-6 text-white/70 text-base md:text-lg leading-relaxed">{t('intro')}</p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {items.map((agent) => (
            <article
              key={agent.name}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-7 md:p-9 transition hover:border-teal/60"
            >
              <p className="text-teal text-sm font-medium">{agent.role}</p>
              <h3 className="mt-2 font-heading text-2xl md:text-3xl text-white">{agent.name}</h3>
              <p className="mt-4 text-white/70 leading-relaxed">{agent.body}</p>
              <Link
                href={`${prefix}${agent.href}`}
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-teal px-6 py-3 text-sm md:text-base font-medium text-darker transition hover:bg-teal/90"
              >
                {agent.cta} →
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
