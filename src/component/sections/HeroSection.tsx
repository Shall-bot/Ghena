"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ANIMATION } from "@/constant/animation";
import { HERO_CONTENT } from "@/constant/content";
import { useUIStore } from "@/store/useUIStore";

const HEADLINE_LINES = [
  ["Brutalist", "concrete", "&", "flora,"],
  ["shaped", "for", "passive", "climate."],
] as const;

const SUBTITLE_WORDS = HERO_CONTENT.subtitle.split(" ");

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const setHowItCoolsOpen = useUIStore((s) => s.setHowItCoolsOpen);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ruleLeft = el.querySelector<HTMLElement>(".hero-rule-left");
    const ruleBottom = el.querySelector<HTMLElement>(".hero-rule-bottom");
    const panelFill = el.querySelector<HTMLElement>(".hero-panel-wipe");
    const sketch = el.querySelector<HTMLElement>(".hero-sketch-reveal");
    const stabilo = el.querySelector<HTMLElement>(".hero-stabilo-reveal");
    const headlineWords = el.querySelectorAll<HTMLElement>(".hero-h-word");
    const subWords = el.querySelectorAll<HTMLElement>(".hero-sub-word");
    const ctaWrap = el.querySelector<HTMLElement>(".hero-cta-reveal");

    if (reduced) {
      if (ruleLeft) ruleLeft.style.transform = "scaleY(1)";
      if (ruleBottom) ruleBottom.style.transform = "scaleX(1)";
      if (panelFill) panelFill.style.clipPath = "inset(0 0 0 0)";
      if (sketch) sketch.style.clipPath = "inset(0 0 0 0)";
      if (stabilo) stabilo.style.clipPath = "inset(0 0 0 0)";
      headlineWords.forEach((w) => (w.style.transform = "translateY(0)"));
      subWords.forEach((w) => (w.style.transform = "translateY(0)"));
      if (ctaWrap) {
        ctaWrap.style.opacity = "1";
        ctaWrap.style.transform = "translateY(0)";
      }
      return;
    }

    // 1. Grid hairlines draw-in synchronized with text & sketch (never alone on blank canvas)
    if (ruleLeft) {
      ruleLeft.animate(
        [
          { transform: "scaleY(0)", opacity: 0 },
          { transform: "scaleY(1)", opacity: 1 },
        ],
        {
          duration: ANIMATION.duration.gridDrawMs,
          delay: 120,
          easing: ANIMATION.ease.monolithGridDraw,
          fill: "forwards",
        }
      );
    }
    if (ruleBottom) {
      ruleBottom.animate(
        [
          { transform: "scaleX(0)", opacity: 0 },
          { transform: "scaleX(1)", opacity: 1 },
        ],
        {
          duration: ANIMATION.duration.gridDrawMs,
          delay: 160,
          easing: ANIMATION.ease.monolithGridDraw,
          fill: "forwards",
        }
      );
    }
    if (panelFill) {
      panelFill.animate(
        [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }],
        {
          duration: ANIMATION.duration.gridDrawMs,
          delay: 100,
          easing: ANIMATION.ease.monolithGridDraw,
          fill: "forwards",
        }
      );
    }

    // 2. Architectural ground-up fixed reveal from bottom (950ms balanced ease-in-out)
    if (sketch) {
      sketch.animate(
        [
          { clipPath: "inset(100% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)" },
        ],
        {
          duration: 950,
          delay: 0,
          easing: ANIMATION.ease.monolithGridDraw,
          fill: "forwards",
        }
      );
    }
    if (stabilo) {
      stabilo.animate(
        [{ clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)" }],
        {
          duration: 1050,
          delay: 250,
          easing: ANIMATION.ease.monolithGridDraw,
          fill: "forwards",
        }
      );
    }

    // 3. Calm, unhurried Monolith masked word-by-word reveal (~2.3s settle)
    let wordCounter = 0;
    headlineWords.forEach((word) => {
      const lineIdx = Number(word.dataset.line ?? 0);
      const wordIdx = Number(word.dataset.word ?? wordCounter++);
      word.animate(
        [{ transform: "translateY(130%)" }, { transform: "translateY(0)" }],
        {
          duration: ANIMATION.duration.wordRevealMs,
          delay: 140 + lineIdx * ANIMATION.stagger.lineMs + wordIdx * ANIMATION.stagger.wordMs,
          easing: ANIMATION.ease.monolithWordReveal,
          fill: "forwards",
        }
      );
    });

    const copyBaseDelay = 140 + (HEADLINE_LINES.length - 1) * ANIMATION.stagger.lineMs + 240;
    subWords.forEach((word, idx) => {
      word.animate(
        [{ transform: "translateY(130%)" }, { transform: "translateY(0)" }],
        {
          duration: ANIMATION.duration.wordRevealMs,
          delay: copyBaseDelay + idx * 20,
          easing: ANIMATION.ease.monolithWordReveal,
          fill: "forwards",
        }
      );
    });

    if (ctaWrap) {
      ctaWrap.animate(
        [
          { opacity: 0, transform: "translateY(14px)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        {
          duration: 1100,
          delay: copyBaseDelay + 340,
          easing: ANIMATION.ease.monolithWordReveal,
          fill: "forwards",
        }
      );
    }
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[calc(100svh-64px)] bg-offwhite overflow-hidden border-b border-hairline flex flex-col justify-between"
    >
      {/* Top-Right Editorial Statement Box with Monolith grid-rule draw-in */}
      <div className="relative z-20 w-full flex justify-end px-5 md:px-10 lg:px-0 pt-6 lg:pt-0">
        <div className="relative w-full lg:w-[645px] lg:px-14 lg:py-12 py-6">
          {/* Solid offwhite backdrop wipe */}
          <div
            aria-hidden="true"
            className="hero-panel-wipe pointer-events-none absolute inset-0 bg-offwhite"
            style={{ clipPath: "inset(0 100% 0 0)" }}
          />
          {/* Left vertical & bottom horizontal 1px hairline draw-in */}
          <span
            aria-hidden="true"
            className="hero-rule-left hidden lg:block pointer-events-none absolute left-0 top-0 bottom-0 w-px bg-hairline origin-top"
            style={{ transform: "scaleY(0)" }}
          />
          <span
            aria-hidden="true"
            className="hero-rule-bottom hidden lg:block pointer-events-none absolute left-0 right-0 bottom-0 h-px bg-hairline origin-left"
            style={{ transform: "scaleX(0)" }}
          />

          <div className="relative z-10">
            <h1 className="font-serif text-[clamp(2.2rem,3.4vw,3.15rem)] leading-[1.15] tracking-[0.01em] text-charcoal">
              {HEADLINE_LINES.map((line, lIdx) => (
                <span key={lIdx} className="block">
                  {line.map((word, wIdx) => (
                    <span
                      key={`${lIdx}-${wIdx}`}
                      className="inline-block overflow-hidden align-bottom mr-[0.24em] last:mr-0 pb-[0.06em]"
                    >
                      <span
                        data-line={lIdx}
                        data-word={wIdx}
                        className="hero-h-word inline-block"
                        style={{ transform: "translateY(130%)" }}
                      >
                        {word}
                      </span>
                    </span>
                  ))}
                </span>
              ))}
            </h1>

            <p className="mt-5 text-[15px] leading-[1.7] text-muted max-w-[520px]">
              {SUBTITLE_WORDS.map((word, idx) => (
                <span
                  key={idx}
                  className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0"
                >
                  <span
                    className="hero-sub-word inline-block"
                    style={{ transform: "translateY(130%)" }}
                  >
                    {word}
                  </span>
                </span>
              ))}
            </p>

            <div
              className="hero-cta-reveal mt-6"
              style={{ opacity: 0, transform: "translateY(14px)" }}
            >
              <button
                type="button"
                onClick={() => setHowItCoolsOpen(true)}
                className="inline-flex items-center justify-center bg-white text-[#1D1D1B] px-6 py-3 text-sm font-medium tracking-[0.005em] border border-[#1D1D1B]/25 hover:border-[#4A6B53] focus:outline-none focus-visible:border-[#4A6B53] transition-colors duration-[340ms] [transition-timing-function:cubic-bezier(0.45,0,0.25,1)] cursor-pointer"
              >
                <span>{HERO_CONTENT.howItCoolsBtn}</span>
              </button>
            </div>
          </div>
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
