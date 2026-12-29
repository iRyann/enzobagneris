import { siteConfig } from '@/config';
import { usePageMeta } from '@/hooks';

/**
 * Mentions legales et donnees personnelles.
 */
export function LegalPage() {
  usePageMeta({
    title: 'Mentions légales',
    description: 'Mentions légales et politique de confidentialité du site enzobagneris.fr.',
    path: '/mentions-legales',
  });

  const { author, legal, url } = siteConfig;

  return (
    <div className="pt-28 pb-20 md:pt-32">
      <article className="mx-auto w-full max-w-3xl px-5 md:px-8">
        <p className="font-display text-sm tracking-[0.2em] text-nature-accent">INFORMATIONS</p>
        <h1 className="mt-2 font-display text-4xl text-nature-dark md:text-5xl">Mentions légales</h1>

        <div className="mt-12 space-y-10 text-[1.02rem] leading-relaxed text-nature-text/85">
          <LegalSection title="Éditeur du site">
            <p>
              Le site <a href={url}>{url.replace('https://', '')}</a> est édité par{' '}
              <strong>{legal.publisher}</strong>, personne physique.
            </p>
            <ul>
              {legal.address && <li>Adresse : {legal.address}</li>}
              {legal.siret && <li>SIRET : {legal.siret}</li>}
              <li>
                Email : <a href={`mailto:${author.email}`}>{author.email}</a>
              </li>
              <li>
                Téléphone : <a href={`tel:${author.phoneCompact}`}>{author.phone}</a>
              </li>
            </ul>
            <p>Directeur de la publication : {legal.publisher}.</p>
          </LegalSection>

          <LegalSection title="Hébergement">
            <p>
              Site hébergé par <strong>{legal.host.name}</strong>, {legal.host.address} (
              <a href={legal.host.url}>{legal.host.url.replace('https://', '')}</a>).
            </p>
            <p>
              Contenus (textes et images) stockés par <strong>{legal.dataHost.name}</strong>,{' '}
              {legal.dataHost.address} (
              <a href={legal.dataHost.url}>{legal.dataHost.url.replace('https://', '')}</a>).
            </p>
          </LegalSection>

          <LegalSection title="Propriété intellectuelle">
            <p>
              Les textes, photographies, illustrations et supports pédagogiques présentés sur ce site
              sont la propriété de {legal.publisher}, sauf mention contraire. Toute reproduction,
              même partielle, nécessite son autorisation préalable.
            </p>
            <p>
              Les logos des structures citées dans « Ils m'ont fait confiance » appartiennent à leurs
              titulaires respectifs et sont reproduits pour illustrer des interventions réalisées.
            </p>
          </LegalSection>

          <LegalSection title="Données personnelles">
            <p>
              Ce site ne comporte ni formulaire, ni compte utilisateur, ni outil de mesure
              d'audience, ni cookie publicitaire. Les polices sont hébergées sur le site lui-même.
            </p>
            <p>
              Comme pour tout site web, les hébergeurs cités ci-dessus traitent techniquement
              l'adresse IP des visiteurs afin d'afficher les pages, sans que ces données soient
              exploitées par l'éditeur.
            </p>
            <p>
              Si vous écrivez par email ou téléphonez, vos coordonnées sont utilisées uniquement pour
              répondre à votre demande. Conformément au RGPD, vous pouvez demander l'accès, la
              rectification ou la suppression de ces données en écrivant à{' '}
              <a href={`mailto:${author.email}`}>{author.email}</a>. Vous pouvez aussi saisir la
              CNIL (<a href="https://www.cnil.fr">cnil.fr</a>).
            </p>
          </LegalSection>
        </div>
      </article>
    </div>
  );
}

function LegalSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3 [&_a]:text-nature-dark [&_a]:underline [&_a]:underline-offset-4 hover:[&_a]:text-nature-accent [&_ul]:space-y-1">
      <h2 className="font-heading text-2xl font-semibold text-nature-dark">{title}</h2>
      {children}
    </section>
  );
}
