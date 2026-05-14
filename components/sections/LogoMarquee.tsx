import { useTranslations } from 'next-intl';

const LOGOS = [
  { src: '/logos/fiat.png', alt: 'Fiat' },
  { src: '/logos/csu.png', alt: 'CSU' },
  { src: '/logos/anglogold.png', alt: 'AngloGold' },
  { src: '/logos/angloamerica.png', alt: 'Anglo American' },
  { src: '/logos/arcelormittal.png', alt: 'ArcelorMittal' },
  { src: '/logos/ca.png', alt: 'C&A' },
  { src: '/logos/cyrela.png', alt: 'Cyrela' },
  { src: '/logos/mrv.png', alt: 'MRV' },
  { src: '/logos/araujo.png', alt: 'Araujo' },
  { src: '/logos/luza.png', alt: 'Luza Group' },
  { src: '/logos/who.png', alt: 'WHO' },
];

export function LogoMarquee() {
  const t = useTranslations('logos');
  const row = [...LOGOS, ...LOGOS];

  return (
    <section className="bg-white py-16 md:py-20 overflow-hidden">
      <p className="text-center text-neutral-500 text-sm md:text-base mb-10">
        {t('heading')}
      </p>

      <div className="relative">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-24 z-10"
          style={{ background: 'linear-gradient(to right, #ffffff, transparent)' }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-24 z-10"
          style={{ background: 'linear-gradient(to left, #ffffff, transparent)' }}
          aria-hidden="true"
        />

        <div className="marquee-track animate-marquee motion-reduce:animate-none">
          {row.map((logo, i) => (
            <div
              key={`${logo.alt}-${i}`}
              className="flex-shrink-0 px-8 md:px-12 flex items-center justify-center opacity-70 hover:opacity-100 transition-opacity"
              style={{ minWidth: 180 }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={logo.src}
                alt={logo.alt}
                loading="lazy"
                height={60}
                style={{ height: 60, width: 'auto', maxWidth: 200, objectFit: 'contain' }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
