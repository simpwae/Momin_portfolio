"use client";

import { ArrowRight, Mail, Phone } from "lucide-react";
import { Icon } from "@/components/shared/icon";
import { siteConfig } from "@/config/site";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-24 py-16 sm:py-20 md:py-24"
    >
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          className="rounded-[2rem] px-6 py-12 sm:px-10 sm:py-16 md:px-16 md:py-20"
          style={{
            background:
              "linear-gradient(120deg, oklch(1 0 0) 0%, oklch(0.94 0.03 285) 45%, oklch(0.84 0.07 285) 100%)",
          }}
        >
          <div className="mx-auto max-w-3xl text-center">
            <h2
              id="contact-heading"
              className="text-[clamp(1.75rem,4.5vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-foreground"
            >
              Let&rsquo;s build something that ships
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[15px] leading-[1.6] text-foreground/65">
              Available for remote Flutter and full-stack work. Tell me about your
              project — I usually reply within 24 hours.
            </p>
          </div>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="mx-auto mt-10 max-w-3xl space-y-4"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="sr-only">Name</span>
                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  autoComplete="name"
                  className="w-full rounded-full bg-white/75 px-6 py-4 text-[14px] text-foreground placeholder:text-foreground/45 ring-1 ring-black/[0.05] backdrop-blur-sm transition-all focus:bg-white focus:outline-none focus:ring-2 focus:ring-foreground/40"
                />
              </label>
              <label className="block">
                <span className="sr-only">Email</span>
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  autoComplete="email"
                  className="w-full rounded-full bg-white/75 px-6 py-4 text-[14px] text-foreground placeholder:text-foreground/45 ring-1 ring-black/[0.05] backdrop-blur-sm transition-all focus:bg-white focus:outline-none focus:ring-2 focus:ring-foreground/40"
                />
              </label>
            </div>

            <label className="block">
              <span className="sr-only">Project description</span>
              <textarea
                name="project"
                rows={6}
                placeholder="Project description…"
                className="w-full resize-none rounded-3xl bg-white/75 px-6 py-4 text-[14px] text-foreground placeholder:text-foreground/45 ring-1 ring-black/[0.05] backdrop-blur-sm transition-all focus:bg-white focus:outline-none focus:ring-2 focus:ring-foreground/40"
              />
            </label>

            <button
              type="submit"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-foreground px-8 py-4 text-[14px] font-medium text-background transition-all hover:bg-foreground/85"
            >
              Submit
              <Icon
                icon={ArrowRight}
                className="size-4 transition-transform group-hover:translate-x-0.5"
              />
            </button>
          </form>

          <div className="mx-auto mt-8 flex max-w-3xl flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13px] text-foreground/60">
            <span>or reach me directly:</span>
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-1.5 hover:text-foreground"
            >
              <Icon icon={Mail} className="size-3.5" />
              {siteConfig.email}
            </a>
            <a
              href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-1.5 hover:text-foreground"
            >
              <Icon icon={Phone} className="size-3.5" />
              {siteConfig.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
