import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import Link from 'next/link';

type Variant = 'primary' | 'ghost' | 'inverse';

type CommonProps = {
  variant?: Variant;
  children: ReactNode;
  className?: string;
};

const base =
  'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm md:text-base font-medium transition-all duration-200 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-teal/60';

const variants: Record<Variant, string> = {
  primary:
    'bg-teal text-darker hover:bg-teal/90 hover:-translate-y-0.5 shadow-[0_0_0_0_rgba(0,180,166,0.0)] hover:shadow-[0_8px_30px_-8px_rgba(0,180,166,0.45)]',
  ghost:
    'border border-white/20 text-white hover:border-teal hover:text-teal bg-transparent',
  inverse:
    'bg-white text-[#007A72] hover:bg-white/95 hover:-translate-y-0.5',
};

export function Button({
  href,
  variant = 'primary',
  children,
  className = '',
  ...rest
}: CommonProps & { href?: string } & ComponentPropsWithoutRef<'a' | 'button'>) {
  const classes = `${base} ${variants[variant]} ${className}`;

  if (href) {
    if (href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('http')) {
      return (
        <a href={href} className={classes} {...(rest as ComponentPropsWithoutRef<'a'>)}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...(rest as ComponentPropsWithoutRef<'button'>)}>
      {children}
    </button>
  );
}
