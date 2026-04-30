import { siteConfig } from "@/config/site";

export function Mission() {
  return (
    <section
      id="mission"
      aria-labelledby="mission-heading"
      className="scroll-mt-24 py-6 sm:py-8"
    >
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          className="rounded-[2rem] px-5 py-6 sm:px-8 sm:py-8 md:px-10 md:py-10"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.72 0.08 200) 0%, oklch(0.62 0.09 205) 100%)",
          }}
        >
          <p
            id="mission-heading"
            className="max-w-[40ch] text-[clamp(1.25rem,2.8vw,2rem)] font-semibold leading-[1.3] tracking-[-0.02em]"
          >
            <span className="text-white">My mission — </span>
            <span
              className="animate-text-reveal bg-[linear-gradient(to_right,#fff_50%,rgba(255,255,255,0.4)_50%)] bg-[length:200%_100%] bg-clip-text text-transparent"
              style={{ WebkitBackgroundClip: "text" }}
            >
              {siteConfig.mission}
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
