/**
 * Configuration des items de navigation.
 */
export const navigationConfig = [
  { label: 'Accueil', to: '/', hash: '#home' },
  { label: 'Services', to: '/services', hash: '' },
  { label: 'Portfolio', to: '/portfolio', hash: '' },
  { label: 'Blog', to: '/blog', hash: '' },
  { label: 'À propos de moi', to: '/about', hash: '' },
  { label: 'Contact', to: '/', hash: '#contact' },
] as const;

export type NavigationItem = (typeof navigationConfig)[number];
