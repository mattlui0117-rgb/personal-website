import type { Metadata } from "next";
import Link from "next/link";
import Gallery from "@/components/Gallery";
import Page from "@/components/Page";
import ProjectGrid from "@/components/ProjectGrid";
import ProjectInfo from "@/components/ProjectInfo";
import { findImage, practice, studio } from "@/content/projects";

export const metadata: Metadata = { title: "Works" };

export default function Works() {
  return (
    <Page>
      <h1 className="sr-only">Works</h1>
      {studio.map((p, i) => (
        <article className="work" key={p.slug}>
          <Gallery rows={[p.rows[0]]} lead={i === 0} />
          <div className="prose">
            <h2><Link href={`/works/${p.slug}`}>{p.title}</Link></h2>
            <ProjectInfo project={p} />
            <p>{p.text[0]}</p>
            <p><Link className="more" href={`/works/${p.slug}`} aria-label={`View more of ${p.title}`}>view more</Link></p>
          </div>
          <Gallery layout="grid" rows={[p.thumbs.map((src) => findImage(p, src))]} />
        </article>
      ))}
      <h2 className="section-title"><Link href="/practice">Practice</Link></h2>
      <ProjectGrid projects={practice} />
    </Page>
  );
}
