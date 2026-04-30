import { Icon } from "@/components/shared/icon";
import { siteConfig } from "@/config/site";

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-24 py-16 sm:py-20 md:py-24"
    >
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_2fr] lg:gap-12">
          <header className="lg:sticky lg:top-28 lg:self-start">
            <h2
              id="services-heading"
              className="text-[clamp(2rem,5vw,3.25rem)] font-semibold leading-[1] tracking-[-0.035em] text-foreground"
            >
              How Can I
              <br />
              Assist You?
            </h2>
          </header>

          <div className="grid gap-4 sm:grid-cols-2">
            {siteConfig.services.map((service) => (
              <article
                key={service.number}
                className="group flex flex-col justify-between rounded-2xl bg-card p-6 ring-1 ring-black/[0.06] transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_32px_-16px_rgba(0,0,0,0.15)] sm:p-7"
              >
                <div className="mb-10 flex items-start gap-4 sm:gap-5">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-lavender-subtle text-foreground/80 ring-1 ring-black/[0.04]">
                    <Icon icon={service.icon} className="size-[18px]" />
                  </span>
                  <p className="text-[13.5px] leading-[1.55] text-muted-foreground">
                    {service.description}
                  </p>
                </div>
                <footer className="flex items-baseline justify-between border-t border-black/[0.06] pt-4">
                  <h3 className="text-[17px] font-semibold tracking-tight text-foreground">
                    {service.title}
                  </h3>
                  <span className="font-mono text-[13px] font-medium text-muted-foreground">
                    {service.number}
                  </span>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
