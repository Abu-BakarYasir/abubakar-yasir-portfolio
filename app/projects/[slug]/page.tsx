import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { projects } from "@/content/projects";
import { CoralLink } from "@/components/ui/links";
import { ProjectGallery } from "@/components/ui/ProjectGallery";
import { ProjectNav } from "@/components/ui/ProjectNav";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: `${project.title}: ${project.tagline}. ${project.problem}`,
  };
}

export default async function CaseStudy({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  if (!project) notFound();

  // Wrap in both directions so the rail is a loop, never a dead end.
  const next = projects[(index + 1) % projects.length];
  const prev = projects[(index - 1 + projects.length) % projects.length];

  const slides = project.cover ? [project.cover, ...project.images] : project.images;

  return (
    <main id="main">
      <section className="bg-navy pt-4 pb-8 lg:pt-8 lg:pb-14">
        <div className="shell">
          <Link
            href={`/#work-${project.slug}`}
            className="group inline-flex min-h-11 items-center gap-1.5 text-sm no-underline transition-colors duration-200 hover:text-peach"
          >
            <ArrowLeft
              aria-hidden
              className="h-4 w-4 transition-transform duration-200 ease-(--ease-soft) group-hover:-translate-x-0.5"
              strokeWidth={1.75}
            />
            All work
          </Link>

          <p className="mt-6 flex items-center gap-2 text-sm leading-5 font-medium lg:mt-10">
            <span aria-hidden className="h-2 w-2 rounded-full bg-coral" />
            {project.status}, {project.year}
          </p>
          <h1 className="mt-3 text-[44px] leading-[46px] font-normal tracking-[-0.045em] lg:text-[clamp(3.25rem,6.2vw,6rem)] lg:leading-[1.02]">
            {project.title}
          </h1>
          <div className="mt-3 lg:mt-5 lg:flex lg:items-center lg:justify-between lg:gap-8">
            <p className="text-[17px] leading-6 text-cream/88 lg:text-[19px] lg:leading-7">{project.tagline}</p>
            {project.liveUrl && (
              <CoralLink href={project.liveUrl} external className="mt-4 flex-none lg:mt-0">
                Visit live site
              </CoralLink>
            )}
          </div>
        </div>
      </section>

      <div className="on-cream bg-cream text-navy">
        <div className="shell pt-6 pb-10 lg:pt-14 lg:pb-[clamp(56px,7vw,104px)]">
          <ProjectGallery images={slides} />

          <div className="mt-10 lg:mt-[clamp(56px,6vw,88px)]">
            <Block label="The problem">
              <p className="text-[clamp(1.0625rem,1rem+0.5vw,1.5rem)] leading-[1.45] tracking-[-0.01em] text-navy">
                {project.problem}
              </p>
            </Block>

            <Block label="Approach">
              <ol>
                {project.approach.map((step, i) => (
                  <li key={step} className="flex gap-3 border-t border-navy/16 py-4 first:border-t-0 first:pt-0 lg:gap-5">
                    <span className="flex-none text-sm leading-6 font-medium text-ink-muted tabular-nums">
                      {i + 1}
                    </span>
                    <span className="leading-6 text-ink lg:text-[17px] lg:leading-[26px]">{step}</span>
                  </li>
                ))}
              </ol>
            </Block>

            <Block label="Highlights">
              <ul className="grid gap-x-8 sm:grid-cols-2">
                {project.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-2.5 border-t border-navy/16 py-3 text-[15px] leading-[22px] first:border-t-0 sm:[&:nth-child(2)]:border-t-0">
                    <span aria-hidden className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-coral" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </Block>

            <Block label="Tech stack">
              <p className="text-[17px] leading-[29px]">{project.stack.join(" · ")}</p>
            </Block>
          </div>
        </div>
      </div>

      <ProjectNav prev={prev} next={next} />
    </main>
  );
}

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-3 border-t border-navy/24 py-7 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-10 lg:py-10">
      <h2 className="flex items-center gap-2 self-start text-sm leading-6 font-medium">
        <span aria-hidden className="h-2 w-2 rounded-full bg-coral" />
        {label}
      </h2>
      <div className="max-w-[820px]">{children}</div>
    </section>
  );
}
