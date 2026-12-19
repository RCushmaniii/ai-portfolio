import type { Metadata } from "next";
import { getPortfolioProjects } from '@/lib/portfolio/loader';
import { FeaturedShowcase } from '@/components/portfolio/FeaturedShowcase';
import { dict } from '@/lib/strings';

const BASE_URL = 'https://ai-portfolio-cushlabs.vercel.app';

export const metadata: Metadata = {
  title: dict.featured_page_title,
  description: dict.featured_page_subtitle,
  alternates: { canonical: `${BASE_URL}/featured` },
};

export default async function FeaturedPage() {
  const projects = await getPortfolioProjects();
  const featured = projects.filter((p) => p.portfolio_featured);

  return (
    <div className="container py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">{dict.featured_page_title}</h1>
        <p className="text-muted-foreground">{dict.featured_page_subtitle}</p>
      </div>

      <FeaturedShowcase projects={featured} />
    </div>
  );
}
