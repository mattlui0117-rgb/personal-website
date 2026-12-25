import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Gallery from "@/components/Gallery";
import Page from "@/components/Page";
import ProjectInfo from "@/components/ProjectInfo";
import { projects } from "@/content/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return { title: project?.title, description: project?.text[0] };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <Page>
      <article>
        <Gallery rows={[project.rows[0]]} lead captions={project.leadCaptions} />
        <div className="prose">
          <h1>{project.title}</h1>
          <ProjectInfo project={project} />
          {project.text.map((t) => <p key={t}>{t}</p>)}
        </div>
        {project.rows.length > 1 && <Gallery rows={project.rows.slice(1)} captions />}
      </article>
      <p className="next-project">
        next project
        <Link href={`/works/${next.slug}`}>{next.title}</Link>
      </p>
    </Page>
  );
}
