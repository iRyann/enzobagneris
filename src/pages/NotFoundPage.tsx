import { Link } from 'react-router-dom';
import { usePageMeta } from '@/hooks';

/**
 * Page 404.
 */
export function NotFoundPage() {
  usePageMeta({ title: 'Page introuvable', noindex: true });

  return (
    <div className="flex min-h-[70svh] items-center pt-28 pb-20">
      <div className="site-container text-center">
        <p className="font-display text-sm tracking-[0.2em] text-nature-accent">ERREUR 404</p>
        <h1 className="mt-3 font-display text-4xl text-nature-dark md:text-5xl">Cette page n'existe pas</h1>
        <p className="mx-auto mt-4 max-w-md text-nature-text/80">
          Le lien est peut-être ancien. Les activités et le journal de terrain restent à portée de clic.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link to="/" className="rounded-full bg-nature-dark px-6 py-3 font-display text-sm tracking-[0.15em] text-nature-light hover:bg-nature-accent transition-colors">
            ACCUEIL
          </Link>
          <Link to="/services" className="rounded-full border border-nature-dark/30 px-6 py-3 font-display text-sm tracking-[0.15em] text-nature-dark hover:bg-nature-dark hover:text-nature-light transition-colors">
            ACTIVITÉS
          </Link>
        </div>
      </div>
    </div>
  );
}
