"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ANIMATION } from "@/constant/animation";
import { HERO_CONTENT, NAV_ITEMS } from "@/constant/content";

export function Navbar() {
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rule = el.querySelector<HTMLElement>(".nav-rule");
    const words = el.querySelectorAll<HTMLElement>(".nav-word");

    if (reduced) {
      if (rule) rule.style.transform = "scaleX(1)";
      words.forEach((w) => {
        w.style.transform = "translateY(0)";
      });
      return;
    }

    if (rule) {
      rule.animate(
        [
          { transform: "scaleX(0)", opacity: 0 },
          { transform: "scaleX(1)", opacity: 1 },
        ],
        {
          duration: ANIMATION.duration.gridDrawMs,
          delay: 80,
          easing: ANIMATION.ease.monolithGridDraw,
          fill: "forwards",
        }
      );
    }

    words.forEach((word, idx) => {
      word.animate(
        [{ transform: "translateY(130%)" }, { transform: "translateY(0)" }],
        {
          duration: ANIMATION.duration.wordRevealMs,
          delay: 100 + idx * ANIMATION.stagger.wordMs,
          easing: ANIMATION.ease.monolithWordReveal,
          fill: "forwards",
        }
      );
    });
  }, []);

  return (
    <header
      ref={headerRef}
      className="w-full bg-offwhite/90 backdrop-blur-sm sticky top-0 z-40 relative"
    >
      <div className="w-full px-5 md:px-10 lg:px-14 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="overflow-hidden inline-block font-serif text-[28px] leading-none tracking-tight text-charcoal hover:text-moss transition-colors duration-[450ms] [transition-timing-function:cubic-bezier(0.23,1,0.32,1)]"
        >
          <span className="nav-word inline-block" style={{ transform: "translateY(130%)" }}>
            {HERO_CONTENT.brand}
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="overflow-hidden inline-block relative text-sm font-medium text-charcoal/80 hover:text-charcoal transition-colors duration-[450ms] [transition-timing-function:cubic-bezier(0.23,1,0.32,1)] after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:w-full after:h-px after:bg-moss after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-[450ms] after:[transition-timing-function:cubic-bezier(0.23,1,0.32,1)]"
            >
              <span className="nav-word inline-block" style={{ transform: "translateY(130%)" }}>
                {item.label}
              </span>
            </a>
          ))}
        </nav>

        <a
          href={HERO_CONTENT.ctaHref}
          className="overflow-hidden inline-block text-sm font-medium text-charcoal hover:text-moss transition-colors duration-[450ms] [transition-timing-function:cubic-bezier(0.23,1,0.32,1)]"
        >
          <span className="nav-word inline-block" style={{ transform: "translateY(130%)" }}>
            {HERO_CONTENT.cta}
          </span>
        </a>
      </div>

      {/* Monolith-style 1px horizontal hairline draw-in */}
      <span
        aria-hidden="true"
        className="nav-rule pointer-events-none absolute left-0 right-0 bottom-0 h-px bg-hairline origin-left"
        style={{ transform: "scaleX(0)" }}
      />
    </header>
  );
}
