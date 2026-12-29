import { Link } from 'react-router-dom';

/**
 * Footer global du site.
 */
export function Footer() {
  return (
    <footer className="bg-nature-light border-t border-nature-dark/10 py-12">
      <div className="site-container flex flex-col items-center gap-6 lg:flex-row lg:justify-between">
        <div className="shrink-0 text-center lg:text-left">
          <Link
            to={{ pathname: '/', hash: '#home' }}
            className="whitespace-nowrap font-display font-bold text-2xl text-nature-dark tracking-widest"
          >
            ENZO BAGNERIS
          </Link>
        </div>

        <nav aria-label="Pied de page" className="flex flex-wrap justify-center gap-x-6 gap-y-3 font-serif text-xs text-nature-muted uppercase tracking-widest">
          {[
            { label: 'Accueil', to: '/' },
            { label: 'Services', to: '/services' },
            { label: 'Portfolio', to: '/portfolio' },
            { label: 'Blog', to: '/blog' },
            { label: 'À propos de moi', to: '/about' },
            { label: 'Mentions légales', to: '/mentions-legales' },
          ].map((item) => (
            <Link key={item.to} to={item.to} className="hover:text-nature-accent transition-colors">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="shrink-0 text-xs text-nature-muted/60 text-center lg:text-right">
          <p>© {new Date().getFullYear()} Enzo Bagneris. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
