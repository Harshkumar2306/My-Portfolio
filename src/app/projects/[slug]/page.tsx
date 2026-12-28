import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAdjacentProjects, getProjectById, PROJECTS } from '@/data/projects';
import CaseStudyView from '@/app/components/CaseStudyView';

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectById(slug);
  if (!project) return { title: 'Project Not Found' };
  return {
    title: project.title,
    description: project.shortDesc,
    alternates: { canonical: `/projects/${project.id}` },
    openGraph: { title: project.fullTitle, description: project.shortDesc, url: `/projects/${project.id}`, type: 'website' },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectById(slug);
  if (!project) notFound();

  const { prev, next } = getAdjacentProjects(project.id);
  const related = project.relatedId ? getProjectById(project.relatedId) ?? null : null;

  return <CaseStudyView project={project} prev={prev} next={next} related={related} />;
}
