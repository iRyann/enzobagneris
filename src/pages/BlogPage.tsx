import { BlogList } from '@/components/features/blog';
import { usePageMeta } from '@/hooks';

/**
 * Page liste des articles.
 */
export function BlogPage() {
  usePageMeta({
    title: 'Blog : journal de terrain',
    description:
      'Retours d\'expérience, notes de terrain et réflexions sur la médiation scientifique et l\'éducation à l\'environnement.',
    path: '/blog',
  });

  return <BlogList />;
}
