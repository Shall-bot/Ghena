"use client";

import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { BREAKPOINTS } from "@/constant/breakpoints";
import { PASSIVE_SYSTEMS, PASSIVE_SYSTEMS_HEADER } from "@/constant/content";

export function PassiveSystemsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(BREAKPOINTS.desktop, () => {
        const trigger = ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top top",
          end: "+=220%",
          pin: true,
          scrub: true,
          onUpdate: (self) => {
            const idx = Math.min(
              PASSIVE_SYSTEMS.length - 1,
              Math.floor(self.progress * PASSIVE_SYSTEMS.length)
            );
            setActiveIndex(idx);
          },
        });
        return () => trigger.kill();
      });
    },
    { scope: sectionRef }
  );

  const current = PASSIVE_SYSTEMS[activeIndex];

  return (
    <section
      id="systems"
      ref={sectionRef}
      className="w-full bg-offwhite py-16 lg:py-24 scroll-mt-16"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
          <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] leading-[1.08] text-charcoal max-w-[660px]">
            {PASSIVE_SYSTEMS_HEADER.title}
          </h2>
          <span className="text-[11px] font-medium tracking-[0.12em] uppercase text-muted">
            STICKY SCROLL STATE 0{activeIndex + 1} / 05 · SVG ANIMATION
          </span>
        </div>

        {/* 5-Column Horizontal Tab Bar (Matches Figma sec_03) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 mb-10">
          {PASSIVE_SYSTEMS.map((sys, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={sys.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`text-left pt-3.5 border-t-2 transition-colors cursor-pointer ${
                  isActive
                    ? "border-moss text-charcoal"
                    : "border-hairline text-muted hover:border-charcoal/40 hover:text-charcoal"
                }`}
              >
                <p
                  className={`text-base font-medium leading-snug ${
                    isActive ? "text-moss" : "text-muted"
                  }`}
                >
                  {sys.metric}
                </p>
                <p
                  className={`mt-1 text-sm leading-snug ${
                    isActive ? "font-medium text-charcoal" : "font-normal text-muted"
                  }`}
                >
                  {sys.shortTitle}
                </p>
              </button>
            );
          })}
        </div>

        {/* Bottom Split: Wide Axonometric SVG Left + Clean Editorial Metric Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 border border-hairline bg-[#F1F0EA] relative aspect-[820/420] overflow-hidden">
            {PASSIVE_SYSTEMS.map((sys, idx) => (
              <img
                key={sys.id}
                src={sys.svgPath}
                alt={`${sys.title} axonometric passive cooling diagram`}
                className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-500 ${
                  idx === activeIndex ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
              />
            ))}
          </div>

          <div className="lg:col-span-5 lg:pl-4">
            <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-moss">
              {current.eyebrow}
            </p>
            <h3 className="mt-2 font-serif text-[40px] lg:text-[44px] leading-none text-charcoal">
              {current.metric}
            </h3>
            <p className="mt-4 text-[17px] leading-[1.6] text-muted max-w-[440px]">
              {current.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
