import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPortfolioProjects, getProjectBySlug } from '@/lib/portfolio/loader';
import { PortfolioDetail } from '@/components/portfolio/PortfolioDetail';
import { JsonLd } from '@/components/JsonLd';
import { dict } from '@/lib/strings';

const BASE_URL = 'https://ai-portfolio-cushlabs.vercel.app';

const SOFTWARE_CATEGORIES = new Set([
  'AI Automation',
  'Tools',
  'Developer Tools',
  'Templates',
]);

function getProjectJsonLd(project: Awaited<ReturnType<typeof getProjectBySlug>>) {
  if (!project) return null;
  const isSoftware = SOFTWARE_CATEGORIES.has(project.category);
  return {
    '@context': 'https://schema.org',
    '@type': isSoftware ? 'SoftwareApplication' : 'CreativeWork',
    name: project.title,
    description: project.tagline,
    url: `${BASE_URL}/portfolio/${project.slug}`,
    ...(project.thumbnail ? { image: project.thumbnail } : {}),
    applicationCategory: project.category,
    author: {
      '@type': 'Person',
      name: 'Robert Cushman',
    },
    ...(isSoftware && project.live_url ? { installUrl: project.live_url } : {}),
  };
}

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const projects = await getPortfolioProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return { title: dict.meta_not_found };
  }

  return {
    title: project.title,
    description: project.tagline,
    openGraph: {
      title: project.title,
      description: project.tagline,
      type: 'article',
      siteName: 'CUSHLABS',
      url: `${BASE_URL}/portfolio/${project.slug}`,
      images: project.thumbnail ? [project.thumbnail] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: project.title,
      description: project.tagline,
      images: project.thumbnail ? [project.thumbnail] : [],
    },
    alternates: { canonical: `${BASE_URL}/portfolio/${slug}` },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: BASE_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Portfolio',
        item: `${BASE_URL}/portfolio`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: project.title,
        item: `${BASE_URL}/portfolio/${project.slug}`,
      },
    ],
  };

  const projectLd = getProjectJsonLd(project);

  return (
    <div className="container py-8">
      <JsonLd data={breadcrumbLd} />
      {projectLd && <JsonLd data={projectLd} />}
      <PortfolioDetail project={project} />
    </div>
  );
}
