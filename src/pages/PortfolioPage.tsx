import { Link } from 'react-router-dom';
import { PortfolioGrid, ScientificIllustration } from '@/components/features/portfolio';
import { PageHeader } from '@/components/ui';
import { usePageMeta } from '@/hooks';

/**
 * Page portfolio.
 */
export function PortfolioPage() {
  usePageMeta({
    title: 'Portfolio : interventions et supports pédagogiques',
    description:
      "Exemples d'interventions de terrain et de supports de médiation scientifique conçus par Enzo Bagneris.",
    path: '/portfolio',
  });

  return (
    <div className="pt-28 pb-20 md:pt-32 animate-in fade-in duration-700">
      <PortfolioHeader />

      <div id="portfolio-list">
        <PortfolioGrid />
      </div>

      <div id="scientific-works">
        <ScientificIllustration />
      </div>

      <PortfolioCta />
    </div>
  );
}

function PortfolioHeader() {
  return (
    <div className="site-container max-w-6xl">
      <PageHeader
        eyebrow="Portfolio"
        title="Interventions & supports"
        lede="De l'animation de terrain à la conception de supports pédagogiques : un aperçu de projets menés auprès des scolaires, du grand public et des structures partenaires."
      />
    </div>
  );
}

function PortfolioCta() {
  return (
    <div className="site-container max-w-6xl">
      <section className="mt-4 flex flex-col gap-6 border-t border-nature-dark/15 pt-10 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="font-heading text-2xl font-semibold text-nature-dark">Un projet similaire ?</h2>
          <p className="mt-2 max-w-xl leading-relaxed text-nature-text/80">
            Animation, programme pour un CSE, étude naturaliste ou support pédagogique sur mesure :
            parlons-en.
          </p>
        </div>
        <Link
          to={{ pathname: '/', hash: '#contact' }}
          className="shrink-0 self-start rounded-full bg-nature-dark px-7 py-3 font-display text-sm tracking-[0.15em] text-nature-light hover:bg-nature-accent transition-colors md:self-auto"
        >
          ME CONTACTER
        </Link>
      </section>
    </div>
  );
}
