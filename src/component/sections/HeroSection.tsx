"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { ANIMATION } from "@/constant/animation";
import { BREAKPOINTS } from "@/constant/breakpoints";
import { HERO_CONTENT } from "@/constant/content";
import { useUIStore } from "@/store/useUIStore";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const setHowItCoolsOpen = useUIStore((s) => s.setHowItCoolsOpen);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(BREAKPOINTS.noReducedMotion, () => {
        // Architectural ground-up reveal of concrete sketch (zero opacity blink)
        gsap.to(".hero-sketch-reveal", {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.95,
          delay: 0.05,
          ease: "power3.inOut",
        });

        // Left-to-right green stabilo marker sweep across flora
        gsap.to(".hero-stabilo-reveal", {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.65,
          delay: 0.55,
          ease: "power2.out",
        });

        gsap.to(".hero-reveal", {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.09,
          delay: 0.18,
          ease: ANIMATION.ease.architectural,
        });
      });

      mm.add(BREAKPOINTS.reducedMotion, () => {
        gsap.set(".hero-sketch-reveal, .hero-stabilo-reveal", { clipPath: "inset(0% 0% 0% 0%)" });
        gsap.set(".hero-reveal", { y: 0, opacity: 1 });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[calc(100svh-64px)] bg-offwhite overflow-hidden border-b border-hairline flex flex-col justify-between"
    >
      {/* Top-Right Editorial Statement Box (solid offwhite + crisp hairline stroke) */}
      <div className="relative z-20 w-full flex justify-end px-5 md:px-10 lg:px-0 pt-6 lg:pt-0">
        <div className="w-full lg:w-[645px] bg-offwhite lg:border-l lg:border-b border-hairline lg:px-14 lg:py-12 py-6">
          <h1 className="hero-reveal opacity-0 translate-y-5 font-serif text-[clamp(2.2rem,3.4vw,3.15rem)] leading-[1.15] tracking-[0.01em] text-charcoal">
            Brutalist concrete &amp; flora,
            <br />
            shaped for passive climate.
          </h1>
          <p className="hero-reveal opacity-0 translate-y-5 mt-5 text-[15px] leading-[1.7] text-muted max-w-[520px]">
            {HERO_CONTENT.subtitle}
          </p>
          <button
            type="button"
            onClick={() => setHowItCoolsOpen(true)}
            className="hero-reveal opacity-0 translate-y-5 mt-6 inline-flex items-center justify-center bg-white text-[#1D1D1B] px-6 py-3 text-sm font-medium tracking-[0.005em] border border-[#1D1D1B]/25 hover:border-[#4A6B53] focus:outline-none focus-visible:border-[#4A6B53] transition-colors duration-200 cursor-pointer"
          >
            <span>{HERO_CONTENT.howItCoolsBtn}</span>
          </button>
        </div>
      </div>

      {/* Edge-to-Edge Architectural Sketch + Green Stabilo Scribbles (Figma 2154:1726) */}
      <div className="relative lg:absolute lg:inset-0 w-full pointer-events-none">
        <div className="relative w-full h-[52vh] sm:h-[62vh] lg:h-full">
          <div
            className="hero-sketch-reveal absolute inset-0"
            style={{ clipPath: "inset(100% 0% 0% 0%)" }}
          >
            <Image
              src={HERO_CONTENT.image}
              alt={HERO_CONTENT.imageAlt}
              fill
              priority
              unoptimized
              sizes="100vw"
              className="object-cover object-left-bottom"
            />
          </div>
          <img
            src="/svg/hero-stabilo.svg"
            alt=""
            aria-hidden="true"
            className="hero-stabilo-reveal absolute inset-0 w-full h-full object-cover object-left-bottom mix-blend-multiply pointer-events-none"
            style={{ clipPath: "inset(0% 100% 0% 0%)" }}
          />
        </div>
      </div>
    </section>
  );
}
