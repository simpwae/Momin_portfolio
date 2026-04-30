import { ArrowUpRight } from "lucide-react";
import { Icon } from "@/components/shared/icon";
import { siteConfig } from "@/config/site";
import type { Project } from "@/types";

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-24 py-16 sm:py-20 md:py-24"
    >
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_2fr] lg:gap-12">
          <header className="lg:sticky lg:top-28 lg:self-start">
            <h2
              id="projects-heading"
              className="text-[clamp(2rem,5vw,3.25rem)] font-semibold leading-[1] tracking-[-0.035em] text-foreground"
            >
              Selected
              <br />
              work
            </h2>
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-foreground px-5 py-2.5 text-[13px] font-medium text-background transition-colors hover:bg-foreground/85"
            >
              See all
              <Icon icon={ArrowUpRight} className="size-4" />
            </a>
          </header>

          <div className="grid gap-4 sm:grid-cols-2">
            {siteConfig.projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-card ring-1 ring-black/[0.06] transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-20px_rgba(0,0,0,0.18)]">
      <div
        className="relative aspect-[4/3] overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.94 0.02 200) 0%, oklch(0.88 0.05 260) 100%)",
        }}
      >
        {/* Decorative mock device card */}
        <div className="absolute inset-6 rounded-2xl bg-white/90 p-4 shadow-[0_12px_32px_-16px_rgba(0,0,0,0.2)] ring-1 ring-black/[0.05]">
          <div className="mb-3 flex items-center gap-2">
            <div className="size-2 rounded-full bg-foreground/15" />
            <div className="h-1.5 w-16 rounded-full bg-foreground/15" />
          </div>
          <h3 className="mb-1 text-[11px] font-semibold leading-tight text-foreground">
            {project.title}
          </h3>
          <p className="text-[9px] leading-snug text-muted-foreground line-clamp-2">
            {project.description}
          </p>
          <div className="mt-3 flex gap-1.5">
            <span className="inline-block h-3 w-10 rounded-full bg-teal" />
            <span className="inline-block h-3 w-6 rounded-full bg-foreground/15" />
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 p-5">
        <div className="flex items-center justify-between">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            {project.company}
          </p>
          <p className="font-mono text-[12px] text-muted-foreground">
            {project.year}
          </p>
        </div>
        <h3 className="text-[17px] font-semibold tracking-tight text-foreground">
          {project.title}
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag, i) => (
            <span
              key={tag}
              className={
                i === 0
                  ? "inline-flex rounded-full bg-teal-subtle px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-wider text-teal"
                  : "inline-flex rounded-full bg-muted px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-wider text-muted-foreground"
              }
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
