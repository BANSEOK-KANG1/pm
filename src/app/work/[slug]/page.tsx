import { notFound } from "next/navigation";
import type { Metadata } from "next";
import CaseDetail from "@/components/CaseDetail";
import { Footer } from "@/components/Contact";
import { getProjectBySlug, projects } from "@/data/projects";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Not Found" };

  return {
    title: `${project.title} — 강반석 PM Portfolio`,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      type: "article",
    },
  };
}

export default async function WorkPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <>
      <div className="mx-auto max-w-3xl px-6 py-16 md:py-20">
        <CaseDetail project={project} />
      </div>
      <Footer />
    </>
  );
}
