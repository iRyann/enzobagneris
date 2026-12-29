import { Section } from '@/components/ui';
import { useProjects } from '@/hooks';
import { ProjectCard } from '../ProjectCard/ProjectCard';

/**
 * Props du composant PortfolioGrid.
 */
export interface PortfolioGridProps {
  limit?: number;
}

/**
 * Grille des projets du portfolio.
 */
export function PortfolioGrid({ limit }: PortfolioGridProps) {
  const { projects, loading, error } = useProjects();
  const displayedProjects = limit ? projects.slice(0, limit) : projects;

  if (loading) {
    return <PortfolioGridSkeleton />;
  }

  if (error) {
    return <PortfolioGridError error={error} />;
  }

  return (
    <Section variant="light" className="relative bg-transparent !py-12">
      <div className="site-container max-w-6xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {displayedProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </Section>
  );
}

/**
 * Skeleton loader pendant le chargement.
 */
function PortfolioGridSkeleton() {
  return (
    <Section variant="light" className="bg-nature-light/50">
      <div className="site-container grid grid-cols-1 lg:grid-cols-2 gap-12">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-96 bg-nature-dark/10 rounded-3xl animate-pulse" />
        ))}
      </div>
    </Section>
  );
}

/**
 * Affichage d'erreur.
 */
function PortfolioGridError({ error }: { error: Error }) {
  return (
    <Section variant="light" className="text-center bg-nature-light/50">
      <h2 className="font-display text-3xl text-nature-dark mb-4">Erreur de chargement</h2>
      <p className="text-nature-muted">{error.message}</p>
    </Section>
  );
}
