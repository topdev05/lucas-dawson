import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DemoSiteView } from "@/components/demos/DemoSiteView";
import { demos, getDemo } from "@/content/demos";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return demos.map((demo) => ({ slug: demo.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const demo = getDemo(slug);
  if (!demo) return { title: "Live site" };
  return {
    title: `${demo.name} · Live demo`,
    description: demo.tagline,
  };
}

export default async function LiveSitePage({ params }: PageProps) {
  const { slug } = await params;
  const demo = getDemo(slug);
  if (!demo) notFound();
  return <DemoSiteView demo={demo} />;
}
