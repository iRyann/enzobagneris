import { ArrowRight, Printer } from 'lucide-react';
import { Link } from 'react-router-dom';
import rawCv from '@/data/cv.json';
import { siteConfig } from '@/config';
import type { CvData, CvEntry } from '@/types';

const cv: CvData = rawCv;

/**
 * Page CV.
 *
 * Mise en page editoriale : une colonne principale datee (experiences,
 * formation) et une colonne laterale (competences, certifications,
 * qualites, interets).
 * Le bouton "Imprimer / PDF" s'appuie sur la feuille d'impression du
 * navigateur, le PDF reste donc toujours a jour avec les donnees.
 */
export function CVPage() {
  return (
    <div className="pt-28 pb-20 md:pt-32 print:p-0 animate-in fade-in duration-700">
      <article className="site-container max-w-6xl">
        <CvHeader />

        <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-20 print:mt-6 print:grid-cols-[minmax(0,1fr)_12rem] print:gap-8">
          <div className="space-y-14 print:space-y-8">
            <CvSection title="Expériences">
              <EntryList entries={cv.experience} />
            </CvSection>
            <CvSection title="Formation">
              <EntryList entries={cv.education} />
            </CvSection>
          </div>

          <aside className="space-y-10 lg:sticky lg:top-28 lg:self-start print:static print:space-y-6">
            <CvSection title="Compétences">
              <div className="space-y-6">
                {cv.skills.map((group) => (
                  <div key={group.label}>
                    <h3 className="font-heading text-base font-semibold text-nature-dark">
                      {group.label}
                    </h3>
                    <ul className="mt-2 space-y-1.5 text-[0.95rem] leading-snug text-nature-text/80">
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </CvSection>

            <CvSection title="Certifications">
              <ul className="space-y-2 text-[0.95rem] leading-snug text-nature-text/80">
                {cv.certifications.map((item) => (
                  <li key={item.title}>
                    {item.title}
                    <span className="text-nature-muted"> · {item.period}</span>
                  </li>
                ))}
              </ul>
            </CvSection>

            <CvSection title="Qualités">
              <p className="text-[0.95rem] leading-relaxed text-nature-text/80">
                {cv.qualities.join(' · ')}
              </p>
            </CvSection>

            <CvSection title="Centres d'intérêt">
              <p className="text-[0.95rem] leading-relaxed text-nature-text/80">
                {cv.interests.join(' · ')}
              </p>
            </CvSection>
          </aside>
        </div>

        <footer className="mt-20 flex flex-col gap-4 border-t border-nature-dark/15 pt-8 sm:flex-row sm:items-center sm:justify-between print:hidden">
          <p className="font-heading text-lg italic text-nature-dark">
            Envie de voir le travail de terrain ?
          </p>
          <Link
            to="/portfolio"
            className="group inline-flex items-center gap-2 font-display text-sm tracking-[0.15em] text-nature-dark hover:text-nature-accent transition-colors"
          >
            EXPLORER LE PORTFOLIO
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </footer>
      </article>
    </div>
  );
}

function CvHeader() {
  const { profile } = cv;
  const { phone, phoneCompact } = siteConfig.author;

  return (
    <header className="grid items-center gap-8 border-b border-nature-dark/15 pb-10 sm:grid-cols-[auto_minmax(0,1fr)] md:gap-12 print:pb-6">
      <img
        src={profile.photo.url}
        alt={profile.photo.alt}
        className="h-32 w-32 rounded-full object-cover ring-1 ring-nature-dark/10 md:h-44 md:w-44 print:h-28 print:w-28"
      />

      <div className="min-w-0">
        <p className="font-display text-sm tracking-[0.2em] text-nature-accent">CURRICULUM VITÆ</p>
        <h1 className="mt-2 font-display text-5xl leading-none text-nature-dark md:text-6xl print:text-4xl">
          {profile.name}
        </h1>
        <p className="mt-3 font-heading text-xl italic leading-snug text-nature-dark/85 md:text-2xl print:text-lg">
          {profile.title}
        </p>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-nature-text/80 md:text-lg print:mt-3 print:text-sm">
          {profile.intro}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-nature-dark print:mt-3">
          <a href={`mailto:${profile.email}`} className="underline-offset-4 hover:underline">
            {profile.email}
          </a>
          <a href={`tel:${phoneCompact}`} className="underline-offset-4 hover:underline">
            {phone}
          </a>
          <span>{profile.license}</span>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-full border border-nature-dark/30 px-4 py-1.5 font-display text-xs tracking-[0.15em] hover:bg-nature-dark hover:text-nature-light transition-colors print:hidden"
          >
            <Printer size={14} /> IMPRIMER / PDF
          </button>
        </div>
      </div>
    </header>
  );
}

function CvSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-6 flex items-center gap-4 font-display text-sm tracking-[0.2em] text-nature-accent print:mb-3">
        {title.toUpperCase()}
        <span className="h-px flex-1 bg-nature-dark/15" aria-hidden="true" />
      </h2>
      {children}
    </section>
  );
}

function EntryList({ entries }: { entries: CvEntry[] }) {
  return (
    <ol className="divide-y divide-nature-dark/10">
      {entries.map((entry) => (
        <li
          key={`${entry.title}-${entry.period}`}
          className="grid gap-x-8 gap-y-1 py-6 first:pt-0 last:pb-0 sm:grid-cols-[9.5rem_minmax(0,1fr)] print:grid-cols-[6rem_minmax(0,1fr)] print:gap-x-4 print:py-2.5 print:break-inside-avoid"
        >
          <p className="pt-1 text-sm text-nature-muted tabular-nums print:pt-0.5 print:text-xs">{entry.period}</p>

          <div>
            <h3 className="font-heading text-xl font-semibold leading-snug text-nature-dark print:text-base">
              {entry.title}
            </h3>
            {(entry.organization || entry.location) && (
              <p className="mt-1 text-[0.95rem] font-medium text-nature-accent">
                {[entry.organization, entry.location].filter(Boolean).join(' · ')}
              </p>
            )}
            {entry.highlights && entry.highlights.length > 0 && (
              <ul className="mt-3 space-y-1.5 text-[0.95rem] leading-relaxed text-nature-text/85 print:mt-1 print:space-y-0.5 print:text-sm">
                {entry.highlights.map((item) => (
                  <li key={item} className="relative pl-5 before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2.5 before:bg-nature-accent">
                    {item}
                  </li>
                ))}
              </ul>
            )}
            {entry.link && (
              <Link
                to={entry.link.to}
                className="group mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-nature-dark underline-offset-4 hover:underline print:hidden"
              >
                {entry.link.label}
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
              </Link>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
