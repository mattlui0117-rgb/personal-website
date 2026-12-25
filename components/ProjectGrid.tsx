import Image from "next/image";
import Link from "next/link";
import { findImage, type Project } from "@/content/projects";

export default function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <ul className="project-grid">
      {projects.map((p) => {
        const cover = findImage(p, p.cover);
        return (
          <li key={p.slug}>
            <Link href={`/works/${p.slug}`}>
              <span className="square">
                <Image src={cover.src} alt="" fill sizes="(max-width: 700px) 50vw, 33vw" />
              </span>
              {p.title}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
