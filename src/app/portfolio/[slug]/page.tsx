import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import Gallery from "@/components/portfolio/Gallery";
import RelatedProjects from "@/components/portfolio/RelatedProjects";
import ViewTracker from "@/components/portfolio/ViewTracker";
import { DemoVideo, Reveal, ScoreRing } from "@/components/portfolio/CaseStudyFx";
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
      <Reveal>
        <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">{title}</h2>
        <div className="mt-5">{children}</div>
      </Reveal>
    </section>
  );
}

// Full width row: heading on the left, content on the right
function Row({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-b border-default py-10">
      <Reveal className="grid gap-4 md:grid-cols-[1fr_2fr] md:gap-12">
        <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">{title}</h2>
        <div>{children}</div>
      </Reveal>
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

// Every shot sits in the same size box, so heights always match
function Shot({
  label,
  image,
  fit = "object-cover",
}: {
  label: string;
  image?: ImageInfo;
  fit?: "object-cover" | "object-contain";
}) {
  if (!image) return null;
  return (
    <figure>
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-default bg-surface">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageUrl(image.url, "f_auto,q_auto,w_900")}
          alt={image.alt || label}
          loading="lazy"
          className={`absolute inset-0 h-full w-full ${fit}`}
        />
      </div>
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
  const videoUrl = project.demoVideo?.url?.trim();

  const meta = [
    project.clientName && { label: "Client", value: project.clientName },
    project.industry && { label: "Industry", value: project.industry },
    project.year && { label: "Year", value: String(project.year) },
    { label: "Status", value: STATE_LABELS[project.projectStatus] },
    project.myRole && { label: "Our role", value: project.myRole },
  ].filter(Boolean) as { label: string; value: string }[];

  const story = [
    { title: "Overview", value: project.overview },
    { title: "About the client", value: project.clientOverview },
  ];
  const process = [
    { title: "Our solution", value: project.solution },
    { title: "Our approach", value: project.approach },
    { title: "Design process", value: project.designProcess },
    { title: "Development process", value: project.developmentProcess },
  ];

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

        {/* Hero: text on the left, buttons on the right */}
        <header className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            {project.eyebrow && (
              <p className="text-sm font-medium uppercase tracking-wide text-primary">
                {project.eyebrow}
              </p>
            )}
            <h1 className="mt-2 font-heading text-4xl font-bold sm:text-5xl">{project.title}</h1>
            <p className="mt-4 text-lg text-muted">{project.shortDescription}</p>
          </div>

          {(project.liveUrl) && (
            <div className="flex shrink-0 flex-wrap gap-3 md:justify-end">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
                >
                  Visit live site <ExternalLink className="h-4 w-4" />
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
        <div className="mt-8">
          {story.map(
            (s) =>
              s.value && (
                <Row key={s.title} title={s.title}>
                  <Text value={s.value} />
                </Row>
              ),
          )}
          {project.objectives.length > 0 && (
            <Row title="Objectives">
              <Bullets items={project.objectives} />
            </Row>
          )}
          {(project.problem || project.challenges.length > 0) && (
            <Row title="The challenge">
              <Text value={project.problem} />
              {project.challenges.length > 0 && (
                <div className={project.problem ? "mt-4" : ""}>
                  <Bullets items={project.challenges} />
                </div>
              )}
            </Row>
          )}
          {process.map(
            (s) =>
              s.value && (
                <Row key={s.title} title={s.title}>
                  <Text value={s.value} />
                </Row>
              ),
          )}
        </div>

        {project.keyFeatures.length > 0 && (
          <Block title="Key features">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {project.keyFeatures.map((f, i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-default bg-surface p-5 transition-transform duration-300 hover:-translate-y-1"
                >
                  <h3 className="font-heading text-base font-bold text-foreground">{f.title}</h3>
                  {f.description && <p className="mt-2 text-sm text-muted">{f.description}</p>}
                </div>
              ))}
            </div>
          </Block>
        )}

        {videoUrl && <DemoVideo key={videoUrl} src={videoUrl} />}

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
              <Shot label="Desktop" fit="object-contain" image={project.screenshots?.desktop} />
              <Shot label="Tablet" fit="object-contain" image={project.screenshots?.tablet} />
              <Shot label="Mobile" fit="object-contain" image={project.screenshots?.mobile} />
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
            <Shot
              label="System architecture"
              fit="object-contain"
              image={project.architectureDiagram}
            />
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
              <div className={project.results.length > 0 ? "mt-6" : ""}>
                <Text value={project.outcome} />
              </div>
            )}
          </Block>
        )}

        {/* Timeline: sticky heading on the left, stacking cards on the right */}
        {project.timeline.length > 0 && (
          <section className="mt-20 grid gap-8 md:grid-cols-[1fr_2fr] md:gap-12">
            <div className="md:sticky md:top-28 md:self-start">
              <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
                Timeline
              </h2>
              <p className="mt-2 text-sm text-muted">How the project moved, step by step.</p>
            </div>
            <ol className="space-y-6">
              {project.timeline.map((t, i) => (
                <li
                  key={i}
                  className="sticky flex gap-5 rounded-2xl border border-default bg-surface p-6 shadow-lg"
                  style={{ top: `${112 + i * 12}px` }}
                >
                  <span className="font-heading text-4xl font-bold text-primary">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    {t.date && <p className="text-xs text-muted">{formatDate(t.date) || t.date}</p>}
                    <p className="font-heading text-lg font-bold text-foreground">{t.title}</p>
                    {t.description && <p className="mt-1 text-sm text-muted">{t.description}</p>}
                  </div>
                </li>
              ))}
            </ol>
          </section>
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
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {scoreItems.map((s) => (
                <ScoreRing key={s.label} label={s.label} value={s.value} />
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
            className="mt-6 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            Start a similar project
          </Link>
        </section>
      </div>
    </main>
  );
}