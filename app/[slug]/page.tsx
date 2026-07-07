import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegacyPage } from "@/components/LegacyPage";
import { getLegacyPage, legacyPages } from "@/lib/legacy-pages";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return legacyPages
    .filter((page) => page.slug !== "index")
    .map((page) => ({
      slug: page.slug,
    }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getLegacyPage(slug);

  if (!page) {
    return {};
  }

  return {
    title: page.title,
    description: page.description,
  };
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const page = getLegacyPage(slug);

  if (!page) {
    notFound();
  }

  return <LegacyPage html={page.html} useSharedChrome={page.useSharedChrome} />;
}
