"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { ANIMATION } from "@/constant/animation";
import { BREAKPOINTS } from "@/constant/breakpoints";
import { FOOTER_CONTENT } from "@/constant/content";

export function FooterSection() {
  const footerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(BREAKPOINTS.noReducedMotion, () => {
        gsap.from(".footer-reveal", {
          y: 18,
          duration: 0.55,
          stagger: 0.06,
          ease: ANIMATION.ease.architectural,
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 92%",
            once: true,
          },
        });
      });
    },
    { scope: footerRef }
  );

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="contact"
      ref={footerRef}
      className="relative w-full bg-offwhite text-charcoal overflow-hidden scroll-mt-16"
    >
      {/* Main Footer Stage (Image sits strictly above the full-width colophon bar) */}
      <div className="relative w-full">
        {/* Background Concrete Pavilion: full uncropped tower via object-contain anchored bottom-right */}
        <div
          className="hidden lg:block absolute right-0 bottom-0 w-[85%] max-w-[1520px] aspect-[1440/810] max-h-full pointer-events-none select-none z-0"
          aria-hidden="true"
        >
          <Image
            src={FOOTER_CONTENT.image}
            alt=""
            fill
            unoptimized
            sizes="85vw"
            className="object-contain object-right-bottom"
          />
        </div>

        <div className="w-full relative z-10 px-5 md:px-10 lg:px-14 pt-12 pb-16 lg:pb-24">
          {/* Left Editorial CTA & Navigation */}
          <div className="pt-8 max-w-[780px]">
            <p className="footer-reveal text-xs font-semibold tracking-[0.08em] uppercase text-moss">
              {FOOTER_CONTENT.eyebrow}
            </p>

            <h2 className="footer-reveal mt-5 text-[clamp(2rem,3.1vw,2.95rem)] leading-[1.12] tracking-[-0.015em] text-charcoal whitespace-pre-line">
              {FOOTER_CONTENT.headlineTop}
            </h2>
            <p className="footer-reveal font-serif italic text-[clamp(2.5rem,4.2vw,3.6rem)] leading-[1.08] text-moss mt-1">
              {FOOTER_CONTENT.headlineAccent}
            </p>

            <div className="footer-reveal mt-8 flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-moss inline-block" aria-hidden="true" />
              <span className="text-[11px] font-semibold tracking-[0.08em] uppercase text-charcoal">
                {FOOTER_CONTENT.availability}
              </span>
            </div>

            <a
              href={`mailto:${FOOTER_CONTENT.email}`}
              className="footer-reveal mt-4 inline-flex items-center justify-between w-full max-w-[396px] h-16 px-6 bg-charcoal text-offwhite hover:bg-moss transition-colors group"
            >
              <span className="text-lg font-medium">{FOOTER_CONTENT.email}</span>
              <span
                className="text-xl text-sage transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              >
                ↗
              </span>
            </a>

            {/* 3-Column Footer Index */}
            <div className="mt-14 pt-8 border-t border-hairline relative">

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                <div>
                  <p className="font-serif text-[30px] leading-none text-charcoal">
                    {FOOTER_CONTENT.brand}
                  </p>
                  <p className="mt-2.5 text-[13px] leading-[1.5] text-muted whitespace-pre-line">
                    {FOOTER_CONTENT.role}
                  </p>
                </div>

                <div>
                  <p className="text-[11px] font-semibold tracking-[0.08em] uppercase text-muted">
                    INDEX
                  </p>
                  <ul className="mt-3 space-y-1.5">
                    {FOOTER_CONTENT.indexLinks.map((lnk) => (
                      <li key={lnk.href}>
                        <a
                          href={lnk.href}
                          className="text-sm font-medium text-charcoal hover:text-moss transition-colors"
                        >
                          {lnk.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="text-[11px] font-semibold tracking-[0.08em] uppercase text-muted">
                    CHANNELS
                  </p>
                  <ul className="mt-3 space-y-1.5">
                    {FOOTER_CONTENT.channels.map((ch) => (
                      <li key={ch.label}>
                        <a
                          href={ch.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm font-medium text-charcoal hover:text-moss transition-colors"
                        >
                          {ch.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Pavilion Image */}
      <div className="lg:hidden relative w-full aspect-[1440/810]">
        <Image
          src={FOOTER_CONTENT.image}
          alt={FOOTER_CONTENT.imageAlt}
          fill
          unoptimized
          sizes="100vw"
          className="object-cover object-bottom"
        />
      </div>

      {/* Full-Width Bottom Colophon Bar */}
      <div className="relative z-20 w-full bg-offwhite border-t border-hairline/70">
        <div className="w-full px-5 md:px-10 lg:px-14">
          <div className="py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <p className="text-xs text-muted">{FOOTER_CONTENT.copyright}</p>
            <button
              type="button"
              onClick={scrollToTop}
              className="text-[13px] font-medium text-charcoal hover:text-moss transition-colors cursor-pointer"
            >
              Back to top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
