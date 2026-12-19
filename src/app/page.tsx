import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FeaturedWork } from "@/components/portfolio/FeaturedWork";
import { getPortfolioProjects } from "@/lib/portfolio/loader";
import { dict } from "@/lib/strings";

const BASE_URL = "https://ai-portfolio-cushlabs.vercel.app";

export const metadata: Metadata = {
  title: dict.meta_title,
  description: dict.meta_description,
  alternates: { canonical: BASE_URL },
  openGraph: {
    title: dict.meta_title,
    description: dict.meta_description,
    url: BASE_URL,
    siteName: "CUSHLABS",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "CushLabs AI Services — AI That Works While You Sleep",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: dict.meta_title,
    description: dict.meta_description,
    images: ["/og-image.png"],
  },
};

export default async function HomePage() {
  const projects = await getPortfolioProjects();

  return (
    <>
      <div className="container py-16 text-center max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold mb-4">{dict.home_title}</h1>
        <p className="text-xl text-muted-foreground mb-4">
          {dict.home_subtitle}
        </p>
        <p className="text-muted-foreground mb-8">{dict.home_description}</p>
        <Button size="lg" asChild>
          <Link href="/portfolio">
            {dict.home_cta}
          </Link>
        </Button>
      </div>

      <FeaturedWork projects={projects} />
    </>
  );
}
