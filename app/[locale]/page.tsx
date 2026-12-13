import { unstable_setRequestLocale } from 'next-intl/server';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { LogoMarquee } from '@/components/sections/LogoMarquee';
import { ProblemSection } from '@/components/sections/ProblemSection';
import { SolutionSection } from '@/components/sections/SolutionSection';
import { AgentsSection } from '@/components/sections/AgentsSection';
import { PortfolioSection } from '@/components/sections/PortfolioSection';
import { CaseSection } from '@/components/sections/CaseSection';
import { TechStackSection } from '@/components/sections/TechStackSection';
import { CTASection } from '@/components/sections/CTASection';

export default function HomePage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <LogoMarquee />
        <ProblemSection />
        <SolutionSection />
        <AgentsSection />
        <PortfolioSection />
        <CaseSection />
        <TechStackSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
