import { usePartners } from '@/hooks';
import type { Partner } from '@/types';

/** Un logo est affiche seulement s'il pointe vers un vrai fichier (pas le placeholder). */
function hasLogo(partner: Partner): boolean {
  const url = partner.logo?.url ?? '';
  return url !== '' && !url.includes('partner-placeholder');
}

/**
 * Liste des partenaires ("Ils m'ont fait confiance").
 * Affiche le logo quand il existe, sinon le nom dans une pastille.
 */
export function PartnersList() {
  const { partners } = usePartners();

  return (
    <ul className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8 mb-14">
      {partners.map((partner) => (
        <li key={partner.name} className="flex items-center justify-center">
          {hasLogo(partner) ? (
            <img
              src={partner.logo.url}
              alt={partner.logo.alt || partner.name}
              title={partner.name}
              loading="lazy"
              className="h-12 md:h-14 w-auto max-w-[170px] md:max-w-[200px] object-contain grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
            />
          ) : (
            <span className="px-6 py-3 border border-nature-dark/10 rounded-full bg-white/40 font-display font-bold text-nature-dark/60 text-sm">
              {partner.name}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
