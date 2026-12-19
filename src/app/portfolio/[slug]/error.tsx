'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { dict } from '@/lib/strings';

export default function ProjectError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="container py-16 text-center">
      <h2 className="text-2xl font-bold mb-4">{dict.error_title}</h2>
      <p className="text-muted-foreground mb-8">{dict.error_description}</p>
      <div className="flex gap-4 justify-center">
        <Button onClick={reset}>{dict.error_try_again}</Button>
        <Button variant="outline" asChild>
          <Link href="/portfolio">
            {dict.error_back_portfolio}
          </Link>
        </Button>
      </div>
    </div>
  );
}
