"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { ANIMATION } from "@/constant/animation";
import { BREAKPOINTS } from "@/constant/breakpoints";
import { SELECTED_WORKS, SELECTED_WORKS_HEADER } from "@/constant/content";

export function SelectedWorksSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const xToRef = useRef<gsap.QuickToFunc | null>(null);
  const yToRef = useRef<gsap.QuickToFunc | null>(null);
  const [hoveredWork, setHoveredWork] = useState<string | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(`${BREAKPOINTS.desktop} and ${BREAKPOINTS.noReducedMotion}`, () => {
        if (cursorRef.current) {
          xToRef.current = gsap.quickTo(cursorRef.current, "x", {
            duration: 0.25,
            ease: "power3.out",
          });
          yToRef.current = gsap.quickTo(cursorRef.current, "y", {
            duration: 0.25,
            ease: "power3.out",
          });
        }

        // Eduard Bodak-inspired scrubbed horizontal word split
        gsap.fromTo(
          ".bodak-line-left",
          { xPercent: -12, opacity: 0.5 },
          {
            xPercent: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 85%",
              end: "top 30%",
              scrub: 0.7,
            },
          }
        );

        gsap.fromTo(
          ".bodak-line-right",
          { xPercent: 12, opacity: 0.5 },
          {
            xPercent: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 85%",
              end: "top 30%",
              scrub: 0.7,
            },
          }
        );
      });

      mm.add(BREAKPOINTS.noReducedMotion, () => {
        gsap.from(".work-card", {
          y: 44,
          opacity: 0,
          duration: ANIMATION.duration.normal,
          stagger: 0.12,
          ease: ANIMATION.ease.architectural,
          scrollTrigger: {
            trigger: ".works-grid",
            start: "top 80%",
            once: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!xToRef.current || !yToRef.current || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    xToRef.current(e.clientX - rect.left);
    yToRef.current(e.clientY - rect.top);
  };

  return (
    <section
      id="works"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative w-full bg-charcoal text-offwhite pt-24 pb-20 lg:pt-32 lg:pb-24 scroll-mt-16 overflow-hidden"
    >
      {/* Custom Architectural Cursor Follower (Desktop) */}
      <div
        ref={cursorRef}
        className={`hidden lg:flex items-center gap-2 top-0 left-0 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-50 px-4 py-2 bg-sage text-charcoal text-xs font-semibold tracking-[0.08em] uppercase transition-opacity duration-200 ${
          hoveredWork ? "opacity-100 scale-100" : "opacity-0 scale-75"
        }`}
        style={{ position: "absolute" }}
        aria-hidden="true"
      >
        <span>{hoveredWork ?? "VIEW"}</span>
        <span>↗</span>
      </div>

      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14">
        {/* Eduard Bodak Kinetic Split Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <h2 className="text-[clamp(2.8rem,5.5vw,4.75rem)] leading-[0.98] tracking-[-0.025em] font-normal">
            <span className="bodak-line-left block">
              {SELECTED_WORKS_HEADER.titleLeading}
            </span>
            <span className="bodak-line-right flex items-center gap-4 mt-1">
              <span className="text-sage" aria-hidden="true">→</span>
              <span className="font-serif italic text-sage">
                {SELECTED_WORKS_HEADER.titleAccent}
              </span>
            </span>
          </h2>
          <p className="text-[15px] leading-[1.6] text-offwhite/70 max-w-[440px]">
            {SELECTED_WORKS_HEADER.subtitle}
          </p>
        </div>

        {/* 2-Column Staggered Architectural Grid */}
        <div className="works-grid relative grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14 lg:gap-y-16">
          <div
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-hairline-dark -translate-x-1/2 pointer-events-none"
            aria-hidden="true"
          />

          {SELECTED_WORKS.map((work) => (
            <article
              key={work.id}
              onMouseEnter={() => setHoveredWork(work.metric)}
              onMouseLeave={() => setHoveredWork(null)}
              className={`work-card group lg:cursor-none ${work.staggered ? "md:mt-20" : ""}`}
            >
              <div className="relative w-full aspect-[664/380] overflow-hidden border border-hairline-dark bg-[#1C1C1A]">
                <Image
                  src={work.image}
                  alt={work.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 664px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>

              <div className="mt-4 flex items-end justify-between gap-4 border-b border-hairline-dark pb-4">
                <div>
                  <p className="text-xs tracking-[0.04em] text-offwhite/60">{work.meta}</p>
                  <h3 className="mt-1.5 text-xl font-medium text-offwhite group-hover:text-sage transition-colors">
                    {work.title}
                  </h3>
                </div>
                <span className="font-serif text-[28px] lg:text-[32px] leading-none text-sage shrink-0">
                  {work.metric}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
