import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { imageUrl, type ProjectCard } from "@/lib/portfolio";

function MiniCard({ project }: { project: ProjectCard }) {
  return (
    <Link
      href={`/portfolio/${project.slug}`}
      className="group block overflow-hidden rounded-2xl border border-default bg-surface"
    >
      {project.thumbnail && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={imageUrl(project.thumbnail.url, "c_fill,w_700,h_440,f_auto,q_auto")}
          alt={project.thumbnail.alt || project.title}
          loading="lazy"
          className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      )}
      <div className="p-5">
        <p className="text-xs font-medium text-primary">{project.category}</p>
        <h3 className="mt-1 font-heading text-lg font-bold text-foreground">{project.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm text-muted">{project.shortDescription}</p>
      </div>
    </Link>
  );
}

interface Props {
  related: ProjectCard[];
  next: ProjectCard | null;
  previous: ProjectCard | null;
}

export default function RelatedProjects({ related, next, previous }: Props) {
  return (
    <>
      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
            Related projects
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <MiniCard key={p.id} project={p} />
            ))}
          </div>
        </section>
      )}

      {(previous || next) && (
        <nav
          aria-label="More projects"
          className="mt-16 flex flex-col gap-4 border-t border-default pt-8 sm:flex-row sm:justify-between"
        >
          {previous ? (
            <Link
              href={`/portfolio/${previous.slug}`}
              className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>
                <span className="block text-xs text-muted">Previous project</span>
                {previous.title}
              </span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link
              href={`/portfolio/${next.slug}`}
              className="inline-flex items-center gap-2 text-right text-sm font-medium text-foreground hover:text-primary sm:ml-auto"
            >
              <span>
                <span className="block text-xs text-muted">Next project</span>
                {next.title}
              </span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </nav>
      )}
    </>
  );
}