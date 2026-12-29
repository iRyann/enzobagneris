import { Link } from 'react-router-dom';

/**
 * Footer global du site.
 */
export function Footer() {
  return (
    <footer className="bg-nature-light border-t border-nature-dark/10 py-12">
      <div className="site-container flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <Link
            to={{ pathname: '/', hash: '#home' }}
            className="font-display font-bold text-2xl text-nature-dark tracking-widest"
          >
            ENZO BAGNERIS
          </Link>
        </div>

        <nav aria-label="Pied de page" className="flex flex-wrap justify-center gap-x-8 gap-y-3 font-serif text-sm text-nature-muted uppercase tracking-widest">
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

        <div className="text-xs text-nature-muted/60 text-center md:text-right">
          <p>© {new Date().getFullYear()} Enzo Bagneris. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
