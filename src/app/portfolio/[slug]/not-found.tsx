'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { dict } from '@/lib/strings';

export default function NotFound() {
  return (
    <div className="container py-16 text-center">
      <h2 className="text-2xl font-bold mb-4">{dict.not_found_project_title}</h2>
      <p className="text-muted-foreground mb-8">{dict.not_found_project_description}</p>
      <Button asChild>
        <Link href="/portfolio">
          {dict.error_back_portfolio}
        </Link>
      </Button>
    </div>
  );
}
