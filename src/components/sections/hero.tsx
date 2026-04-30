import Image from "next/image";
import {
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { Icon } from "@/components/shared/icon";
import { siteConfig } from "@/config/site";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      className={className}
    >
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      className={className}
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative scroll-mt-24 pt-28 pb-16 sm:pt-32 md:pb-24"
    >
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.1fr] lg:items-center lg:gap-12">

          {/* ════ Left — headline column ════ */}
          <div className="flex flex-col gap-7">
            {/* Availability pill */}
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-teal-subtle px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-teal">
              <span className="size-1.5 rounded-full bg-teal" />
              Available for work
            </span>

            {/* H1 */}
            <h1
              id="hero-heading"
              className="text-[clamp(2.25rem,6.5vw,4.75rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-foreground"
            >
              Hi, I&rsquo;m a
              <br />
              Flutter
              <br />
              developer
              <sup className="ml-1 align-super text-[0.35em] font-medium tracking-normal text-foreground/50">
                ©
              </sup>
            </h1>

            {/* Subtext */}
            <p className="max-w-[48ch] text-[13px] leading-[1.65] text-muted-foreground sm:text-[14px]">
              {siteConfig.tagline}
            </p>

            {/* Tech stack strip */}
            <div className="flex flex-wrap gap-2">
              {siteConfig.stack.map((tech) => (
                <span
                  key={tech.name}
                  className={
                    tech.featured
                      ? "inline-flex items-center rounded-full bg-teal px-3.5 py-1.5 text-[12px] font-semibold text-white"
                      : "inline-flex items-center rounded-full bg-white px-3.5 py-1.5 text-[12px] font-medium text-foreground/75 ring-1 ring-black/[0.06]"
                  }
                >
                  {tech.name}
                </span>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-1">
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full bg-foreground px-7 py-3.5 text-sm font-medium text-background transition-colors hover:bg-foreground/85"
              >
                Contact Me
              </a>
            </div>
          </div>

          {/* ════ Right — bento stack ════ */}
          <div className="grid grid-cols-2 gap-2.5 sm:gap-4">

            {/* Profile card */}
            <article className="order-1 rounded-2xl bg-card p-3 shadow-[0_4px_24px_-12px_rgba(0,0,0,0.08)] ring-1 ring-black/[0.05] sm:rounded-3xl sm:p-5">
              <header className="mb-3">
                <h2 className="text-[15px] font-semibold leading-tight tracking-tight text-foreground sm:text-[22px]">
                  {siteConfig.name}
                </h2>
                <p className="mt-0.5 text-[10px] text-muted-foreground sm:text-[13px]">
                  {siteConfig.location}
                </p>
              </header>

              <div className="relative mb-2 aspect-[5/3] overflow-hidden rounded-xl bg-muted sm:mb-3 sm:aspect-[4/3] sm:rounded-2xl">
                {/* Decorative mini-mockup */}
                <div
                  aria-hidden
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.92 0.04 200) 0%, oklch(0.85 0.06 285) 100%)",
                  }}
                />
                <div className="absolute inset-4 rounded-xl bg-white/85 p-3 shadow-sm ring-1 ring-black/5">
                  <div className="mb-2 h-1.5 w-12 rounded-full bg-foreground/15" />
                  <div className="mb-1 h-2 w-24 rounded-full bg-foreground/25" />
                  <div className="h-2 w-20 rounded-full bg-foreground/15" />
                  <div className="mt-3 flex gap-1.5">
                    <div className="size-4 rounded-full bg-teal" />
                    <div className="h-4 w-10 rounded-full bg-foreground/10" />
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-2 py-1 text-[9px] font-semibold uppercase tracking-wider text-background sm:px-3 sm:py-1.5 sm:text-[11px]">
                  <span className="inline-block size-1.5 rounded-full bg-teal" />
                  {siteConfig.expertise}
                </span>
              </div>

              <p className="mt-2 text-[10px] font-medium text-foreground/80 sm:mt-3 sm:text-[13px]">
                {siteConfig.rate}
              </p>
            </article>

            {/* Portrait card */}
            <article className="order-2 self-stretch overflow-hidden rounded-2xl shadow-[0_4px_24px_-12px_rgba(0,0,0,0.08)] ring-1 ring-black/[0.05] sm:rounded-3xl">
              <div className="relative h-full min-h-[200px] w-full">
                <Image
                  src={siteConfig.avatar}
                  alt={siteConfig.author}
                  fill
                  priority
                  sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                  style={{ objectPosition: "center 15%" }}
                />
              </div>
            </article>

            {/* Mission / quick pitch card (instead of client logos) */}
            <article
              className="group/mission order-3 col-span-2 rounded-2xl p-3 shadow-[0_4px_24px_-12px_rgba(0,0,0,0.08)] ring-1 ring-black/[0.05] sm:rounded-3xl sm:p-5"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.94 0.03 285) 0%, oklch(0.85 0.06 285) 100%)",
              }}
            >
              <p className="shimmer-sweep relative overflow-hidden text-[11px] font-medium leading-relaxed text-foreground/85 sm:text-[13px]">
                {siteConfig.mission}
              </p>

              <dl className="mt-3 grid grid-cols-3 gap-1.5 sm:mt-4 sm:gap-2">
                {siteConfig.stats.map((stat) => (
                  <div key={stat.label} className="rounded-lg bg-white/60 p-1.5 backdrop-blur-sm sm:rounded-xl sm:p-2.5">
                    <dd className="text-[14px] font-bold leading-none tracking-tight text-foreground sm:text-[18px]">
                      {stat.value}
                    </dd>
                    <dt className="mt-0.5 text-[8px] font-medium uppercase tracking-wider text-foreground/65 sm:mt-1 sm:text-[9.5px]">
                      {stat.label}
                    </dt>
                  </div>
                ))}
              </dl>
            </article>
          </div>
        </div>

        {/* ════ Social circles row ════ */}
        <div className="mt-10 flex flex-wrap items-center gap-2.5 sm:mt-12">
          <SocialCircle
            href={siteConfig.links.github}
            label={`View ${siteConfig.author} on GitHub`}
            external
          >
            <GitHubIcon className="size-[18px]" />
          </SocialCircle>
          <SocialCircle
            href={siteConfig.links.linkedin}
            label={`View ${siteConfig.author} on LinkedIn`}
            external
          >
            <LinkedInIcon className="size-[18px]" />
          </SocialCircle>
          <SocialCircle
            href={`https://mail.google.com/mail/?view=cm&to=${siteConfig.email}`}
            label={`Email ${siteConfig.author}`}
            external
          >
            <Icon icon={Mail} className="size-[18px]" />
          </SocialCircle>
          <SocialCircle
            href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
            label={`Call ${siteConfig.author}`}
          >
            <Icon icon={Phone} className="size-[18px]" />
          </SocialCircle>
          <SocialCircle
            href={`https://wa.me/${siteConfig.whatsapp}`}
            label={`WhatsApp ${siteConfig.author}`}
            external
          >
            <Icon icon={MessageCircle} className="size-[18px]" />
          </SocialCircle>

          <span className="ml-auto inline-flex items-center gap-1.5 text-[12px] text-muted-foreground">
            <Icon icon={MapPin} className="size-3.5" />
            {siteConfig.location}
          </span>
        </div>
      </div>
    </section>
  );
}

function SocialCircle({
  href,
  label,
  external,
  children,
}: {
  href: string;
  label: string;
  external?: boolean;
  children: React.ReactNode;
}) {
  const externalProps = external
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};
  return (
    <a
      href={href}
      aria-label={label}
      {...externalProps}
      className="inline-flex size-11 items-center justify-center rounded-full bg-white text-foreground/75 shadow-[0_4px_12px_-6px_rgba(0,0,0,0.12)] ring-1 ring-black/[0.05] transition-all hover:-translate-y-0.5 hover:text-foreground hover:shadow-[0_8px_20px_-8px_rgba(0,0,0,0.18)]"
    >
      {children}
    </a>
  );
}
