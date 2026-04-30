"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 sm:pt-5">
      <nav
        aria-label="Main navigation"
        className={[
          "mx-auto flex max-w-6xl items-center justify-between rounded-full bg-white px-3 py-2 transition-all duration-300",
          scrolled
            ? "shadow-[0_8px_32px_-12px_rgba(0,0,0,0.18)] ring-1 ring-black/5"
            : "shadow-[0_4px_20px_-8px_rgba(0,0,0,0.08)] ring-1 ring-black/[0.04]",
        ].join(" ")}
      >
        <a
          href="#hero"
          className="flex items-center gap-2.5 pl-2 pr-3 py-1 text-sm font-bold tracking-[0.05em] text-foreground"
        >
          <span
            aria-hidden
            className="flex size-8 items-center justify-center rounded-full bg-foreground text-[15px] font-bold text-background"
          >
            {siteConfig.monogram}
          </span>
          <span className="uppercase">{siteConfig.name}</span>
        </a>

        <a
          href="#contact"
          className="inline-flex items-center rounded-full bg-foreground px-5 py-2.5 text-[13px] font-medium text-background transition-colors hover:bg-foreground/85"
        >
          Book a call
        </a>
      </nav>
    </header>
  );
}
