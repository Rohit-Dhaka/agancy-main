import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { imageUrl, STATE_LABELS, type ProjectCard as ProjectCardData } from "@/lib/portfolio";

interface ProjectCardProps {
  project: ProjectCardData;
  variant?: "grid" | "list";
}

function Badges({ project }: { project: ProjectCardData }) {
  if (!project.isFeatured && project.projectStatus === "completed") return null;

  return (
    <div className="absolute top-3 left-3 flex flex-wrap gap-2">
      {project.isFeatured && (
        <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">Featured</span>
      )}
      {project.projectStatus !== "completed" && (
        <span className="rounded-full bg-canvas px-3 py-1 text-xs font-semibold text-foreground">
          {STATE_LABELS[project.projectStatus]}
        </span>
      )}
    </div>
  );
}

export default function ProjectCard({ project, variant = "grid" }: ProjectCardProps) {
  const isList = variant === "list";
  const thumbnail = project.thumbnail;
  const meta = [project.year, project.clientName].filter(Boolean).join(" · ");

  return (
    <article className="group overflow-hidden rounded-2xl border border-default bg-canvas transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <Link
        href={`/portfolio/${project.slug}`}
        aria-label={`View project: ${project.title}`}
        className={isList ? "flex flex-col sm:flex-row" : "block"}
      >
        <div className={`relative overflow-hidden bg-surface ${isList ? "aspect-[4/3] sm:aspect-auto sm:w-72 sm:shrink-0" : "aspect-[4/3]"}`}>
          {thumbnail ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={imageUrl(thumbnail.url, "c_fill,w_800,h_600,f_auto,q_auto")}
              alt={thumbnail.alt || project.title}
              width={800}
              height={600}
              loading="lazy"
              className="size-full object-cover transition duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="grid size-full place-items-center text-muted">No image</div>
          )}
          <Badges project={project} />
        </div>

        <div className="flex min-w-0 flex-1 flex-col p-5">
          <p className="text-xs font-semibold tracking-wide text-primary uppercase">{project.eyebrow || project.category}</p>
          <h3 className="mt-1 font-heading text-xl font-bold">{project.title}</h3>
          <p className="mt-2 line-clamp-2 text-muted">{project.shortDescription}</p>

          {project.technologies.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
              {project.technologies.slice(0, 4).map((tech) => (
                <li key={tech} className="rounded-full bg-surface px-3 py-1 text-xs font-medium text-muted">
                  {tech}
                </li>
              ))}
              {project.technologies.length > 4 && (
                <li className="rounded-full bg-surface px-3 py-1 text-xs font-medium text-muted">+{project.technologies.length - 4}</li>
              )}
            </ul>
          )}

          <div className="mt-auto flex items-center justify-between gap-3 pt-5 text-sm text-muted">
            <span className="truncate">{meta}</span>
            <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-primary">
              View project
              <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}