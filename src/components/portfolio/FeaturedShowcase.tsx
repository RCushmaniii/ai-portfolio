'use client';

import { FeaturedCard } from './FeaturedCard';
import type { PortfolioProject } from '@/lib/portfolio/types';

interface FeaturedShowcaseProps {
  projects: PortfolioProject[];
}

export function FeaturedShowcase({ projects }: FeaturedShowcaseProps) {
  return (
    <div className="flex flex-col gap-6">
      {projects.map((project) => (
        <FeaturedCard key={project.slug} project={project} />
      ))}
    </div>
  );
}
