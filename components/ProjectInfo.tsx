import type { Project } from "@/content/projects";

export default function ProjectInfo({ project }: { project: Project }) {
  return (
    <>
      <p className="subtitle">{project.subtitle}</p>
      <dl className="meta">
        {project.meta.map(([label, value]) => (
          <div key={label}>
            <dt>{label}:</dt> <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
