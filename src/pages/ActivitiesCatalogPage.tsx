import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { ScientificIllustration } from '@/components/features/services';
import { PageHeader } from '@/components/ui';
import { activityAudiences } from '@/data/activities';
import { useActivities, usePageMeta } from '@/hooks';
import type { Activity, ActivityAudience } from '@/types';

const AUDIENCE_LABELS: Record<string, string> = {
  'Grand Public': 'Grand public',
  Scolaires: 'Scolaires',
  'Entreprises (RSE)': 'Entreprises · CSE',
};

/**
 * Page Services : catalogue des activites.
 *
 * La fiche d'une activite s'ouvre avec ?fiche=<id> : le lien se partage,
 * et le bouton retour du navigateur ramene au catalogue.
 */
export function ActivitiesCatalogPage() {
  const [params, setParams] = useSearchParams();
  const { activities, loading } = useActivities();
  const ficheId = params.get('fiche');
  const selected = ficheId ? activities.find((a) => a.id === ficheId) : undefined;

  usePageMeta(
    selected
      ? {
          title: `${selected.title} · Services`,
          description: selected.shortDescription,
          path: `/services?fiche=${selected.id}`,
          image: selected.image.url,
        }
      : {
          title: 'Services : animations nature pour écoles, CSE et grand public',
          description:
            "Ateliers nature à Toulouse et environs : chaque activité se décline pour les scolaires, les entreprises (CSE, RSE) et le grand public.",
          path: '/services',
        },
  );

  const open = (id: string) => {
    setParams({ fiche: id });
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="pt-28 pb-20 md:pt-32 animate-in fade-in duration-700">
      <div className="site-container max-w-6xl">
        {selected ? (
          <ActivitySheet activity={selected} />
        ) : (
          <>
            <PageHeader
              eyebrow="Services"
              title="Ateliers & animations nature"
              lede={
                <>
                  Chaque activité se décline pour trois publics : <strong>scolaires</strong>,{' '}
                  <strong>entreprises et CSE</strong>, <strong>grand public</strong>. Le contenu,
                  la durée et le niveau s'adaptent à vos objectifs, à Toulouse et environs.
                </>
              }
            />
            <ActivitiesGrid activities={activities} loading={loading} onOpen={open} />
          </>
        )}
      </div>
      {!selected && (
        <>
          <ScientificIllustration />
          <div className="site-container max-w-6xl">
            <CustomProjectCta />
          </div>
        </>
      )}
    </div>
  );
}

function ActivitiesGrid({
  activities,
  loading,
  onOpen,
}: {
  activities: Activity[];
  loading: boolean;
  onOpen: (id: string) => void;
}) {
  return (
    <ul className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {loading
        ? Array.from({ length: 3 }).map((_, i) => (
            <li key={i} className="aspect-[4/3] animate-pulse rounded-2xl bg-nature-dark/10" />
          ))
        : activities.map((activity) => (
            <li key={activity.id}>
              <button type="button" onClick={() => onOpen(activity.id)} className="group block w-full text-left">
                <div className="overflow-hidden rounded-2xl">
                  <img
                    loading="lazy"
                    decoding="async"
                    src={activity.image.url}
                    alt={activity.image.alt}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="mt-5 font-display text-xs tracking-[0.2em] text-nature-accent">
                  {activity.category.toUpperCase()}
                </p>
                <h2 className="mt-1 font-heading text-2xl font-semibold leading-snug text-nature-dark">
                  {activity.title}
                </h2>
                <p className="mt-2 leading-relaxed text-nature-text/80">{activity.shortDescription}</p>
                <span className="mt-4 inline-flex items-center gap-2 font-display text-xs tracking-[0.15em] text-nature-dark group-hover:text-nature-accent transition-colors">
                  VOIR LA FICHE
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </span>
              </button>
            </li>
          ))}
    </ul>
  );
}

function ActivitySheet({ activity }: { activity: Activity }) {
  const [params, setParams] = useSearchParams();
  const audiences = (activityAudiences as readonly ActivityAudience[]).filter((a) => activity.modules[a]);
  const requested = params.get('public') as ActivityAudience | null;
  const current: ActivityAudience | undefined =
    requested && audiences.includes(requested) ? requested : audiences[0];
  const module = current ? activity.modules[current] : undefined;

  const select = (audience: ActivityAudience) =>
    setParams({ fiche: activity.id, public: audience }, { replace: true });

  return (
    <article>
      <Link
        to="/services"
        className="group inline-flex items-center gap-2 font-display text-xs tracking-[0.15em] text-nature-dark hover:text-nature-accent transition-colors"
      >
        <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" />
        TOUS LES SERVICES
      </Link>

      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
        <div>
          <img
            src={activity.image.url}
            alt={activity.image.alt}
            className="aspect-[4/3] w-full rounded-2xl object-cover"
          />
          <p className="mt-6 font-display text-xs tracking-[0.2em] text-nature-accent">
            {activity.category.toUpperCase()}
          </p>
          <h1 className="mt-1 font-display text-4xl leading-tight text-nature-dark md:text-5xl">
            {activity.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-nature-text/80">{activity.fullDescription}</p>
        </div>

        <div>
          <p className="font-display text-xs tracking-[0.2em] text-nature-muted">CHOISIR UN PUBLIC</p>
          <div role="tablist" aria-label="Public" className="mt-3 flex flex-wrap gap-2">
            {audiences.map((audience) => {
              const active = audience === current;
              return (
                <button
                  key={audience}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => select(audience)}
                  className={`rounded-full border px-5 py-2 text-sm transition-colors ${
                    active
                      ? 'border-nature-dark bg-nature-dark text-nature-light'
                      : 'border-nature-dark/25 text-nature-dark hover:border-nature-dark'
                  }`}
                >
                  {AUDIENCE_LABELS[audience] ?? audience}
                </button>
              );
            })}
          </div>

          {module && (
            <div role="tabpanel" className="mt-8 border-t border-nature-dark/15 pt-8">
              <h2 className="font-heading text-3xl font-semibold leading-snug text-nature-dark">{module.title}</h2>
              <p className="mt-3 leading-relaxed text-nature-text/85">{module.description}</p>

              <dl className="mt-6 grid grid-cols-2 divide-x divide-nature-dark/10 border-y border-nature-dark/10 py-4">
                <div className="pr-4">
                  <dt className="font-display text-xs tracking-[0.2em] text-nature-muted">DURÉE</dt>
                  <dd className="mt-1 font-heading text-lg text-nature-dark">{module.duration}</dd>
                </div>
                <div className="pl-4">
                  <dt className="font-display text-xs tracking-[0.2em] text-nature-muted">PUBLIC</dt>
                  <dd className="mt-1 font-heading text-lg text-nature-dark">{current && (AUDIENCE_LABELS[current] ?? current)}</dd>
                </div>
              </dl>

              <h3 className="mt-8 font-display text-xs tracking-[0.2em] text-nature-muted">CE QUE L'ON Y APPREND</h3>
              <ul className="mt-3 space-y-2 leading-relaxed text-nature-text/85">
                {module.keyLearning.map((item: string) => (
                  <li key={item} className="relative pl-5 before:absolute before:left-0 before:top-[0.75em] before:h-px before:w-2.5 before:bg-nature-accent">
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link
                  to={{ pathname: '/', hash: '#contact' }}
                  className="rounded-full bg-nature-dark px-7 py-3 font-display text-sm tracking-[0.15em] text-nature-light hover:bg-nature-accent transition-colors"
                >
                  DEMANDER UN DEVIS
                </Link>
                <p className="text-sm text-nature-muted">Format et contenu ajustables à votre groupe.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

function CustomProjectCta() {
  return (
    <section className="mt-20 flex flex-col gap-6 border-t border-nature-dark/15 pt-10 md:flex-row md:items-center md:justify-between">
      <div>
        <h2 className="font-heading text-2xl font-semibold text-nature-dark">Un besoin spécifique ?</h2>
        <p className="mt-2 max-w-xl leading-relaxed text-nature-text/80">
          Une thématique précise, un site à étudier, un programme sur l'année : je conçois des
          interventions sur mesure.
        </p>
      </div>
      <Link
        to={{ pathname: '/', hash: '#contact' }}
        className="shrink-0 self-start rounded-full border border-nature-dark/30 px-7 py-3 font-display text-sm tracking-[0.15em] text-nature-dark hover:bg-nature-dark hover:text-nature-light transition-colors md:self-auto"
      >
        EN PARLER
      </Link>
    </section>
  );
}
