

import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import Gallery from "@/components/portfolio/Gallery";
import RelatedProjects from "@/components/portfolio/RelatedProjects";
import ViewTracker from "@/components/portfolio/ViewTracker";
import { STATE_LABELS, getProject, imageUrl, type ImageInfo } from "@/lib/portfolio";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const result = await getProject(slug);
  if (!result || "redirectTo" in result) return { title: "Portfolio" };
  const { project } = result;
  return {
    title: project.seo?.metaTitle || project.title,
    description: project.seo?.metaDescription || project.shortDescription,
  };
}

function formatDate(value?: string) {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-IN", { month: "short", year: "numeric" });
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-14">
      <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">{title}</h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function Text({ value }: { value?: string }) {
  if (!value) return null;
  return <p className="whitespace-pre-line text-base leading-relaxed text-muted">{value}</p>;
}

function Bullets({ items }: { items: string[] }) {
  if (items.length === 0) return null;
  return (
    <ul className="list-disc space-y-2 pl-5 text-base text-muted">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

function Shot({ label, image }: { label: string; image?: ImageInfo }) {
  if (!image) return null;
  return (
    <figure>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={imageUrl(image.url, "f_auto,q_auto,w_900")}
        alt={image.alt || label}
        loading="lazy"
        className="w-full rounded-xl border border-default"
      />
      <figcaption className="mt-2 text-center text-xs text-muted">{label}</figcaption>
    </figure>
  );
}

// Shown while the project loads
function ProjectSkeleton() {
  return (
    <main className="min-h-screen bg-canvas pb-24 pt-28">
      <div className="mx-auto w-full max-w-7xl animate-pulse px-4 sm:px-6 lg:px-8">
        <div className="h-10 w-2/3 rounded-xl bg-surface" />
        <div className="mt-4 h-5 w-1/2 rounded-lg bg-surface" />
        <div className="mt-10 aspect-video w-full rounded-3xl bg-surface" />
      </div>
    </main>
  );
}

// params and the fetch are only known at request time, so they stay inside Suspense
export default function ProjectPage({ params }: PageProps) {
  return (
    <Suspense fallback={<ProjectSkeleton />}>
      <ProjectContent params={params} />
    </Suspense>
  );
}

async function ProjectContent({ params }: PageProps) {
  const { slug } = await params;
  const result = await getProject(slug);

  if (!result) notFound();
  // Old slug: send visitors and search engines to the new address
  if ("redirectTo" in result) permanentRedirect(`/portfolio/${result.redirectTo}`);

  const { project, related, next, previous } = result;

  const scoreItems = [
    { label: "Performance", value: project.scores?.performance },
    { label: "SEO", value: project.scores?.seo },
    { label: "Accessibility", value: project.scores?.accessibility },
    { label: "Best practices", value: project.scores?.bestPractices },
  ].filter((s): s is { label: string; value: number } => typeof s.value === "number");

  const vitals = project.scores?.coreWebVitals;
  const hasShots =
    project.screenshots?.desktop || project.screenshots?.tablet || project.screenshots?.mobile;

  const meta = [
    project.clientName && { label: "Client", value: project.clientName },
    project.industry && { label: "Industry", value: project.industry },
    project.year && { label: "Year", value: String(project.year) },
    { label: "Status", value: STATE_LABELS[project.projectStatus] },
    project.myRole && { label: "Our role", value: project.myRole },
  ].filter(Boolean) as { label: string; value: string }[];

  return (
    <main className="bg-canvas pb-24 pt-28 text-foreground">
      <ViewTracker slug={project.slug} />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/portfolio"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          All projects
        </Link>

        {/* Hero */}
        <header className="mt-6 max-w-3xl">
          {project.eyebrow && (
            <p className="text-sm font-medium uppercase tracking-wide text-primary">
              {project.eyebrow}
            </p>
          )}
          <h1 className="mt-2 font-heading text-4xl font-bold sm:text-5xl">{project.title}</h1>
          <p className="mt-4 text-lg text-muted">{project.shortDescription}</p>

          {(project.liveUrl || project.githubUrl) && (
            <div className="mt-6 flex flex-wrap gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground"
                >
                  Visit live site <ExternalLink className="h-4 w-4" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-default px-5 py-2.5 text-sm font-medium text-foreground"
                >
                  View source <ExternalLink className="h-4 w-4" />
                </a>
              )}
            </div>
          )}
        </header>

        {project.coverImage && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageUrl(project.coverImage.url, "f_auto,q_auto,w_1600")}
            alt={project.coverImage.alt || project.title}
            className="mt-10 w-full rounded-3xl border border-default object-cover"
          />
        )}

        {/* Facts */}
        <dl className="mt-10 grid grid-cols-2 gap-6 rounded-2xl border border-default bg-surface p-6 sm:grid-cols-3 lg:grid-cols-5">
          {meta.map((m) => (
            <div key={m.label}>
              <dt className="text-xs uppercase tracking-wide text-muted">{m.label}</dt>
              <dd className="mt-1 text-sm font-medium text-foreground">{m.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 flex flex-wrap gap-2">
          {[...project.technologies, ...project.tags].map((t) => (
            <span
              key={t}
              className="rounded-full border border-default bg-surface px-3 py-1 text-xs text-muted"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Case study */}
        <div className="max-w-3xl">
          {project.overview && (
            <Block title="Overview">
              <Text value={project.overview} />
            </Block>
          )}
          {project.clientOverview && (
            <Block title="About the client">
              <Text value={project.clientOverview} />
            </Block>
          )}
          {project.objectives.length > 0 && (
            <Block title="Objectives">
              <Bullets items={project.objectives} />
            </Block>
          )}
          {(project.problem || project.challenges.length > 0) && (
            <Block title="The challenge">
              <Text value={project.problem} />
              {project.challenges.length > 0 && (
                <div className={project.problem ? "mt-4" : ""}>
                  <Bullets items={project.challenges} />
                </div>
              )}
            </Block>
          )}
          {project.solution && (
            <Block title="Our solution">
              <Text value={project.solution} />
            </Block>
          )}
          {project.approach && (
            <Block title="Our approach">
              <Text value={project.approach} />
            </Block>
          )}
          {project.designProcess && (
            <Block title="Design process">
              <Text value={project.designProcess} />
            </Block>
          )}
          {project.developmentProcess && (
            <Block title="Development process">
              <Text value={project.developmentProcess} />
            </Block>
          )}
        </div>

        {project.keyFeatures.length > 0 && (
          <Block title="Key features">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {project.keyFeatures.map((f, i) => (
                <div key={i} className="rounded-2xl border border-default bg-surface p-5">
                  <h3 className="font-heading text-base font-bold text-foreground">{f.title}</h3>
                  {f.description && <p className="mt-2 text-sm text-muted">{f.description}</p>}
                </div>
              ))}
            </div>
          </Block>
        )}

        {project.demoVideo?.url && (
          <Block title="Demo">
            <video
              src={project.demoVideo.url}
              controls
              preload="metadata"
              className="w-full max-w-4xl rounded-2xl border border-default"
            />
          </Block>
        )}

        {project.gallery.length > 0 && (
          <Block title="Gallery">
            <Gallery
              images={project.gallery.map((g) => ({
                url: imageUrl(g.url, "f_auto,q_auto,w_1600"),
                alt: g.alt || project.title,
                caption: g.caption,
              }))}
            />
          </Block>
        )}

        {hasShots && (
          <Block title="On every device">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              <Shot label="Desktop" image={project.screenshots?.desktop} />
              <Shot label="Tablet" image={project.screenshots?.tablet} />
              <Shot label="Mobile" image={project.screenshots?.mobile} />
            </div>
          </Block>
        )}

        {(project.beforeAfter?.before || project.beforeAfter?.after) && (
          <Block title="Before and after">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <Shot label="Before" image={project.beforeAfter?.before} />
              <Shot label="After" image={project.beforeAfter?.after} />
            </div>
          </Block>
        )}

        {project.architectureDiagram && (
          <Block title="Architecture">
            <Shot label="System architecture" image={project.architectureDiagram} />
          </Block>
        )}

        {(project.results.length > 0 || project.outcome) && (
          <Block title="Results">
            {project.results.length > 0 && (
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                {project.results.map((r, i) => (
                  <div key={i} className="rounded-2xl border border-default bg-surface p-6">
                    <p className="font-heading text-3xl font-bold text-primary">{r.value}</p>
                    <p className="mt-1 text-sm text-muted">{r.label}</p>
                  </div>
                ))}
              </div>
            )}
            {project.outcome && (
              <div className={`max-w-3xl ${project.results.length > 0 ? "mt-6" : ""}`}>
                <Text value={project.outcome} />
              </div>
            )}
          </Block>
        )}

        {project.timeline.length > 0 && (
          <Block title="Timeline">
            <ol className="max-w-3xl space-y-6 border-l border-default pl-6">
              {project.timeline.map((t, i) => (
                <li key={i} className="relative">
                  <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-primary" />
                  <p className="font-heading text-base font-bold text-foreground">{t.title}</p>
                  {t.date && <p className="text-xs text-muted">{formatDate(t.date) || t.date}</p>}
                  {t.description && <p className="mt-1 text-sm text-muted">{t.description}</p>}
                </li>
              ))}
            </ol>
          </Block>
        )}

        {project.team.length > 0 && (
          <Block title="Team">
            <div className="flex flex-wrap gap-3">
              {project.team.map((m, i) => (
                <div key={i} className="rounded-xl border border-default bg-surface px-4 py-3">
                  <p className="text-sm font-medium text-foreground">{m.name}</p>
                  {m.role && <p className="text-xs text-muted">{m.role}</p>}
                </div>
              ))}
            </div>
          </Block>
        )}

        {(scoreItems.length > 0 || vitals) && (
          <Block title="Quality scores">
            <div className="grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2">
              {scoreItems.map((s) => (
                <div key={s.label}>
                  <div className="flex justify-between text-sm">
                    <span className="text-foreground">{s.label}</span>
                    <span className="font-medium text-foreground">{s.value}</span>
                  </div>
                  <div className="mt-1 h-2 overflow-hidden rounded-full bg-surface">
                    <div
                      className="h-full rounded-full bg-primary"
                      style={{ width: `${Math.min(100, Math.max(0, s.value))}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            {vitals && (vitals.lcp || vitals.cls || vitals.inp) && (
              <p className="mt-4 text-sm text-muted">
                Core Web Vitals:
                {vitals.lcp ? ` LCP ${vitals.lcp}` : ""}
                {vitals.cls ? ` · CLS ${vitals.cls}` : ""}
                {vitals.inp ? ` · INP ${vitals.inp}` : ""}
              </p>
            )}
          </Block>
        )}

        <RelatedProjects related={related} next={next} previous={previous} />

        {/* Call to action */}
        <section className="mt-20 rounded-3xl border border-default bg-surface p-8 text-center sm:p-12">
          <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
            Want something like this?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted">
            Tell us about your idea and we will get back to you with a plan.
          </p>
          <Link
            href={`/contact?project=${encodeURIComponent(project.title)}`}
            className="mt-6 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground"
          >
            Start a similar project
          </Link>
        </section>
      </div>
    </main>
  );
}