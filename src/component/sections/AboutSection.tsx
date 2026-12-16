"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { BREAKPOINTS } from "@/constant/breakpoints";
import { ABOUT_CONTENT } from "@/constant/content";

function SplitChars({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  return (
    <span className={className} aria-label={text}>
      {Array.from(text).map((ch, idx) => (
        <span
          key={`${idx}-${ch}`}
          aria-hidden="true"
          className="tumble-char inline-block will-change-transform"
        >
          {ch === " " ? "\u00A0" : ch}
        </span>
      ))}
    </span>
  );
}

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Desktop scrubbed 6-stage Portal -> Intro -> Obys Tumble + Photo Glide -> Bio
      mm.add(`${BREAKPOINTS.desktop} and ${BREAKPOINTS.noReducedMotion}`, () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=180%",
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
          },
        });

        // Stage 1: Sage portal square expands from 6px seed -> 407px -> full viewport #F6F5F0
        tl.fromTo(
          ".portal-outer",
          { width: 6, height: 6, opacity: 1 },
          { width: 407, height: 407, duration: 0.25, ease: "power2.inOut" }
        )
          .fromTo(
            ".portal-inner",
            { width: 0, height: 0, opacity: 0 },
            { width: 350, height: 344, opacity: 1, duration: 0.2, ease: "power2.out" },
            "<0.05"
          )
          .to([".portal-outer", ".portal-inner"], {
            width: "160vmax",
            height: "160vmax",
            duration: 0.3,
            ease: "power3.inOut",
          })
          // Sequential pause on clean #F6F5F0 before Intro enters
          .to({}, { duration: 0.08 })
          // Stage 2: Intro state (2138:382) fades in on left
          .fromTo(
            ".about-intro-layer",
            { opacity: 0, y: 24 },
            { opacity: 1, y: 0, duration: 0.22, ease: "power3.out" }
          )
          .fromTo(
            ".about-morph-photo",
            { opacity: 0, scale: 0.92 },
            { opacity: 1, scale: 1, duration: 0.22, ease: "power3.out" },
            "<"
          )
          // Brief hold so Intro is readable
          .to({}, { duration: 0.14 })
          // Stage 3: Obys Letter Tumble + Photo glides Left -> Right (440x520)
          .to(".tumble-char", {
            y: () => gsap.utils.random(28, 56),
            rotation: () => gsap.utils.random(-18, 18),
            opacity: 0,
            stagger: { amount: 0.24, from: "start" },
            duration: 0.35,
            ease: "power3.inOut",
          })
          .to(
            ".about-morph-photo",
            {
              x: 918,
              y: -20,
              width: 440,
              height: 520,
              duration: 0.48,
              ease: "power3.inOut",
            },
            "<0.06"
          )
          // Stage 4: Final Bio (2143:382) & studio caption appear on left & under photo
          .fromTo(
            ".about-bio-layer",
            { opacity: 0, y: 28 },
            { opacity: 1, y: 0, duration: 0.3, ease: "power3.out" },
            "-=0.22"
          )
          .fromTo(
            ".about-caption",
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.2, ease: "power2.out" },
            "-=0.14"
          );
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full bg-charcoal overflow-hidden scroll-mt-16"
    >
      {/* Portal Backdrop Layers (Dark -> Sage Frame -> Full-Bleed Off-White Flood) */}
      <div
        className="hidden lg:flex motion-reduce:hidden portal-outer absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-sage items-center justify-center pointer-events-none z-0"
        aria-hidden="true"
      >
        <div className="portal-inner shrink-0 bg-offwhite" />
      </div>

      {/* Desktop Interactive Pinned Stage */}
      <div className="hidden lg:flex motion-reduce:hidden relative mx-auto max-w-[1440px] min-h-screen items-center justify-center">

        {/* Stage Content Container (1440x746) */}
        <div className="relative z-10 w-full h-[746px] px-14 flex items-center">
          {/* Intro Headline Layer (2138:382) */}
          <div className="about-intro-layer opacity-0 absolute left-[248px] top-[184px] right-14 pointer-events-none">
            <p className="font-serif text-[88px] xl:text-[104px] leading-[1.02] text-charcoal">
              <SplitChars text={ABOUT_CONTENT.introLead} />
            </p>
            <p className="mt-2 text-[46px] xl:text-[56px] leading-[1.1] text-charcoal">
              <SplitChars text={ABOUT_CONTENT.introRoleSans} />{" "}
              <SplitChars
                text={ABOUT_CONTENT.introRoleSerif}
                className="font-serif italic text-moss"
              />
            </p>
          </div>

          {/* Shared Morphing Portrait Photo (starts 173x210 left, glides to 440x520 right) */}
          <div className="about-morph-photo opacity-0 absolute left-[56px] top-[116px] w-[173px] h-[210px] border border-charcoal overflow-hidden bg-offwhite z-20">
            <Image
              src={ABOUT_CONTENT.portrait}
              alt={ABOUT_CONTENT.portraitAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 440px"
              className="object-cover"
            />
          </div>

          {/* Studio Caption under final right portrait */}
          <p className="about-caption opacity-0 absolute left-[974px] top-[628px] font-serif italic text-[18px] text-charcoal z-20">
            {ABOUT_CONTENT.portraitCaption}
          </p>

          {/* Final Left Bio Layer (2143:382) */}
          <div className="about-bio-layer opacity-0 w-[760px] pr-8 z-10">
            <h2 className="font-serif text-[48px] leading-[1.12] tracking-[-0.01em] text-charcoal">
              {ABOUT_CONTENT.bioHeadline}
            </h2>
            <p className="mt-6 text-[16px] leading-[1.65] text-muted max-w-[660px]">
              {ABOUT_CONTENT.bioBody}
            </p>
            <p className="mt-8 text-[11px] font-medium tracking-[0.06em] uppercase text-charcoal/70">
              {ABOUT_CONTENT.metaLine}
            </p>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet / Reduced-Motion Clean Static Layout */}
      <div className="lg:hidden motion-reduce:block bg-offwhite text-charcoal py-16 px-5 md:px-10">
        <div className="max-w-[760px] mx-auto space-y-10">
          <div>
            <h2 className="font-serif text-[clamp(2rem,6vw,2.75rem)] leading-[1.12] text-charcoal">
              {ABOUT_CONTENT.bioHeadline}
            </h2>
            <p className="mt-5 text-[15px] leading-[1.65] text-muted">
              {ABOUT_CONTENT.bioBody}
            </p>
            <p className="mt-6 text-[11px] font-medium tracking-[0.06em] uppercase text-charcoal/70">
              {ABOUT_CONTENT.metaLine}
            </p>
          </div>

          <div>
            <div className="relative w-full max-w-[440px] aspect-[440/520] border border-charcoal overflow-hidden">
              <Image
                src={ABOUT_CONTENT.portrait}
                alt={ABOUT_CONTENT.portraitAlt}
                fill
                sizes="(max-width: 768px) 100vw, 440px"
                className="object-cover"
              />
            </div>
            <p className="mt-3 font-serif italic text-[18px] text-charcoal">
              {ABOUT_CONTENT.portraitCaption}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
