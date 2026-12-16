"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { BREAKPOINTS } from "@/constant/breakpoints";
import { PHILOSOPHY_CONTENT } from "@/constant/content";

/**
 * 1:1 Gini (ginivini.com) seamless scroll choreography:
 * Phase 1: Centered landscape frame + eyebrow -> expands smoothly to 100vw x 100vh full-bleed with centered display word.
 * Phase 2: Full-bleed photo shrinks smoothly into a compact centered thumbnail on #F6F5F0.
 * Phase 3: Centered serif architectural quote rises smoothly beneath the thumbnail.
 */
export function PhilosophySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(`(min-width: 768px) and ${BREAKPOINTS.noReducedMotion}`, () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=240%",
            pin: true,
            scrub: 0.75,
            anticipatePin: 1,
          },
        });

        // 0% -> 28%: Wide landscape frame expands to full viewport + eyebrow fades out
        tl.fromTo(
          ".gini-intro-title",
          { opacity: 1, y: 0 },
          { opacity: 0, y: -24, duration: 0.2, ease: "power2.in" },
          0
        )
          .fromTo(
            ".gini-frame",
            { width: "56vw", height: "48vh", y: 82 },
            { width: "100vw", height: "100vh", y: 0, duration: 0.35, ease: "power2.inOut" },
            0
          )
          .fromTo(
            ".gini-overlay-scrim",
            { opacity: 0 },
            { opacity: 0.32, duration: 0.2, ease: "power1.out" },
            0.18
          )
          .fromTo(
            ".gini-overlay-word",
            { opacity: 0, scale: 0.96 },
            { opacity: 1, scale: 1, duration: 0.22, ease: "power2.out" },
            0.22
          )
          // Brief hold at 100vw full-bleed (Gini "TERRITORY" beat)
          .to({}, { duration: 0.14 })
          // 45% -> 82%: Overlay fades out as full-bleed photo shrinks into centered thumbnail
          .to(".gini-overlay-word", {
            opacity: 0,
            y: -16,
            duration: 0.16,
            ease: "power2.in",
          })
          .to(
            ".gini-overlay-scrim",
            { opacity: 0, duration: 0.16 },
            "<"
          )
          .to(
            ".gini-frame",
            {
              width: "240px",
              height: "180px",
              y: -96,
              duration: 0.42,
              ease: "power3.inOut",
            },
            "<0.04"
          )
          // 72% -> 100%: Centered editorial quote rises cleanly below the shrunk thumbnail
          .fromTo(
            ".gini-quote-wrap",
            { opacity: 0, y: 40 },
            { opacity: 1, y: 0, duration: 0.32, ease: "power3.out" },
            "-=0.16"
          )
          // Gentle hold at final composition before unpinning seamlessly
          .to({}, { duration: 0.12 });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className="relative w-full bg-offwhite overflow-hidden"
    >
      {/* Desktop Seamless Pinned Gini Stage */}
      <div className="hidden md:flex motion-reduce:hidden relative w-full h-svh min-h-[680px] items-center justify-center">
        {/* Top Centered Eyebrow & Italic Title (Gini Phase 0 opening, clears 64px sticky navbar) */}
        <div className="gini-intro-title absolute top-20 lg:top-24 inset-x-0 text-center pointer-events-none z-10 px-6">
          <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-charcoal/70">
            THEORY
          </p>
          <p className="font-serif italic text-[clamp(2.2rem,3.6vw,3.4rem)] leading-[1.05] text-charcoal mt-1">
            Passive Climate
          </p>
        </div>

        {/* Morphing Courtyard Photo Container (62vw -> 100vw full-bleed -> 260x196px thumbnail) */}
        <div className="gini-frame relative overflow-hidden z-20 will-change-[width,height,transform]">
          <Image
            src={PHILOSOPHY_CONTENT.image}
            alt={PHILOSOPHY_CONTENT.imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />

          {/* Subtle contrast scrim + Giant centered word during 100vw full-bleed phase */}
          <div
            className="gini-overlay-scrim opacity-0 absolute inset-0 bg-charcoal pointer-events-none"
            aria-hidden="true"
          />
          <div className="gini-overlay-word opacity-0 absolute inset-0 flex flex-col items-center justify-center px-6 text-center pointer-events-none">
            <p className="font-serif text-[clamp(3.2rem,7vw,6.25rem)] leading-none tracking-[0.06em] uppercase text-offwhite">
              CLIMATE ENGINE
            </p>
            <p className="mt-4 text-xs md:text-sm tracking-[0.14em] uppercase text-offwhite/85 max-w-[540px]">
              Airflow · Thermal Mass · Biophilic Shade
            </p>
          </div>
        </div>

        {/* Final Centered Quote beneath the shrunk 240x180 thumbnail */}
        <div className="gini-quote-wrap opacity-0 absolute inset-x-0 top-1/2 translate-y-6 flex justify-center px-6 md:px-12 z-10 pointer-events-none">
          <blockquote className="font-serif text-[clamp(1.65rem,2.7vw,2.75rem)] leading-[1.2] tracking-[-0.01em] text-charcoal text-center max-w-[920px]">
            {PHILOSOPHY_CONTENT.quote}
          </blockquote>
        </div>
      </div>

      {/* Mobile & Reduced-Motion Clean Static Fallback */}
      <div className="md:hidden motion-reduce:flex flex-col items-center text-center py-20 px-5 gap-10">
        <div className="relative w-full max-w-[280px] aspect-[4/3] overflow-hidden">
          <Image
            src={PHILOSOPHY_CONTENT.image}
            alt={PHILOSOPHY_CONTENT.imageAlt}
            fill
            sizes="280px"
            className="object-cover"
          />
        </div>
        <blockquote className="font-serif text-[clamp(1.5rem,5vw,2.25rem)] leading-[1.2] text-charcoal max-w-[780px]">
          {PHILOSOPHY_CONTENT.quote}
        </blockquote>
      </div>
    </section>
  );
}
