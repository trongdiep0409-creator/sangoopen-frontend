import Link from "next/link";
import { Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card product-card">
      <div className="product-visual" />
      <div className="product-card-body">
        <div className="product-meta">
          <span className="tag">{project.location}</span>
          <span className="tag">{project.type}</span>
        </div>
        <h3>{project.title}</h3>
        <p>{project.floor}</p>
        <div className="text-muted">{project.area} · {project.duration}</div>
        <Link href={`/du-an/${project.slug}`} className="btn dark">Xem chi tiết</Link>
      </div>
    </article>
  );
}
