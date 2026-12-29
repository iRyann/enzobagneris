import { PageHeader } from '@/components/ui';

/**
 * En-tete de la page blog.
 */
export function BlogHeader() {
  return (
    <div className="mb-12">
      <PageHeader
        eyebrow="Blog"
        title="Journal de terrain"
        lede="Retours d'expérience, notes de terrain et réflexions sur la médiation scientifique et l'éducation à l'environnement."
      />
    </div>
  );
}
