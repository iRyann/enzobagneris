/**
 * Props du composant PageHeader.
 */
export interface PageHeaderProps {
  /** Petit libelle au-dessus du titre, ex. "SERVICES". */
  eyebrow: string;
  title: string;
  lede?: React.ReactNode;
  align?: 'left' | 'center';
}

/**
 * En-tete commun des pages interieures : libelle, titre, chapeau, filet.
 * Meme hierarchie typographique sur Services, Portfolio, Blog, CV et
 * Mentions legales.
 */
export function PageHeader({ eyebrow, title, lede, align = 'left' }: PageHeaderProps) {
  const centered = align === 'center';
  return (
    <header className={`border-b border-nature-dark/15 pb-10 ${centered ? 'text-center' : ''}`}>
      <p className="font-display text-sm tracking-[0.2em] text-nature-accent">{eyebrow.toUpperCase()}</p>
      <h1 className="mt-2 font-display text-4xl leading-tight text-nature-dark md:text-6xl">{title}</h1>
      {lede && (
        <p
          className={`mt-5 max-w-2xl text-base leading-relaxed text-nature-text/80 md:text-lg ${
            centered ? 'mx-auto' : ''
          }`}
        >
          {lede}
        </p>
      )}
    </header>
  );
}
