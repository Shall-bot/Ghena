"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";
import { BREAKPOINTS } from "@/constant/breakpoints";
import { HERO_CONTENT, NAV_ITEMS } from "@/constant/content";

export function Navbar() {
  const headerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(BREAKPOINTS.noReducedMotion, () => {
        gsap.to(".nav-item", {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.05,
          delay: 0.08,
          ease: "power3.out",
        });
      });
      mm.add(BREAKPOINTS.reducedMotion, () => {
        gsap.set(".nav-item", { y: 0, opacity: 1 });
      });
    },
    { scope: headerRef }
  );

  return (
    <header
      ref={headerRef}
      className="w-full bg-offwhite/90 backdrop-blur-sm border-b border-hairline sticky top-0 z-40"
    >
      <div className="w-full px-5 md:px-10 lg:px-14 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="nav-item opacity-0 -translate-y-2 font-serif text-[28px] leading-none tracking-tight text-charcoal hover:text-moss transition-colors"
        >
          {HERO_CONTENT.brand}
        </Link>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-item opacity-0 -translate-y-2 relative text-sm font-medium text-charcoal/80 hover:text-charcoal transition-colors after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-full after:h-px after:bg-moss after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={HERO_CONTENT.ctaHref}
          className="nav-item opacity-0 -translate-y-2 text-sm font-medium text-charcoal hover:text-moss transition-colors"
        >
          {HERO_CONTENT.cta}
        </a>
      </div>
    </header>
  );
}
