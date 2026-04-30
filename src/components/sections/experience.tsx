import { ArrowUpRight, Briefcase } from "lucide-react";
import { Icon } from "@/components/shared/icon";
import { siteConfig } from "@/config/site";
import type { Role } from "@/types";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-24 py-16 sm:py-20 md:py-24"
    >
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2">
          {/* Intro card — spans full width on its row */}
          <article className="flex flex-col justify-between rounded-2xl bg-card p-7 ring-1 ring-black/[0.06] sm:col-span-2 sm:flex-row sm:items-center sm:gap-8">
            <div>
              <h2
                id="experience-heading"
                className="text-[clamp(1.75rem,4vw,2.5rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-foreground"
              >
                Wanna see
                <br />
                my experience?
              </h2>
            </div>
            <a
              href="#contact"
              className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-full bg-foreground px-6 py-3 text-[13px] font-medium text-background transition-colors hover:bg-foreground/85 sm:mt-0"
            >
              Book a call
              <Icon icon={ArrowUpRight} className="size-4" />
            </a>
          </article>

          {siteConfig.experience.map((role) => (
            <RoleCard key={`${role.company}-${role.period}`} role={role} />
          ))}
        </div>
      </div>
    </section>
  );
}

function RoleCard({ role }: { role: Role }) {
  return (
    <article className="group flex flex-col gap-4 rounded-2xl bg-card p-6 ring-1 ring-black/[0.06] transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_32px_-16px_rgba(0,0,0,0.15)] sm:p-7">
      <header className="flex items-center gap-3">
        <span className="flex size-9 items-center justify-center rounded-xl bg-muted text-muted-foreground ring-1 ring-black/[0.04]">
          <Icon icon={Briefcase} className="size-[16px]" />
        </span>
        <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          {role.company}
        </p>
      </header>

      <h3 className="text-[17px] font-semibold leading-snug tracking-tight text-foreground">
        {role.role}
      </h3>

      <footer className="mt-auto flex items-center justify-between pt-2">
        <span className="font-mono text-[12px] text-muted-foreground">
          {role.period}
        </span>
        <span className="text-[12px] text-muted-foreground">
          {role.location}
        </span>
      </footer>
    </article>
  );
}
