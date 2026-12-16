"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { BREAKPOINTS } from "@/constant/breakpoints";
import { SELECTED_WORKS } from "@/constant/content";
import { useUIStore } from "@/store/useUIStore";

const COLUMN_TONES = ["bg-[#141413]", "bg-[#222B24]", "bg-[#1C1C1A]", "bg-[#141413]"] as const;

/**
 * Realevate "9. page drop" inspired 4-column architectural curtain drop.
 */
export function PageLoader() {
  const loaderRef = useRef<HTMLDivElement>(null);
  const setLoaderDone = useUIStore((s) => s.setLoaderDone);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(BREAKPOINTS.noReducedMotion, () => {
        const tl = gsap.timeline({
          onComplete: () => {
            setLoaderDone(true);
            gsap.set(loaderRef.current, { display: "none" });
          },
        });

        tl.from(".loader-meta", {
          y: 14,
          opacity: 0,
          duration: 0.35,
          stagger: 0.05,
          ease: "power2.out",
        }).to(
          ".loader-col",
          {
            yPercent: 100,
            duration: 0.85,
            stagger: 0.09,
            ease: "power4.inOut",
          },
          "+=0.25"
        );
      });

      mm.add(BREAKPOINTS.reducedMotion, () => {
        setLoaderDone(true);
        gsap.set(loaderRef.current, { display: "none" });
      });
    },
    { scope: loaderRef }
  );

  return (
    <div
      ref={loaderRef}
      className="fixed inset-0 z-50 grid grid-cols-2 md:grid-cols-4 pointer-events-none motion-reduce:hidden overflow-hidden"
      aria-hidden="true"
    >
      {SELECTED_WORKS.map((work, idx) => (
        <div
          key={work.id}
          className={`loader-col relative h-full ${COLUMN_TONES[idx]} border-r border-hairline-dark last:border-r-0 flex flex-col justify-between p-5 md:p-7 text-offwhite`}
        >
          <span className="loader-meta text-xs font-semibold tracking-[0.14em] text-sage">
            0{idx + 1}
          </span>

          <div className="loader-meta my-auto space-y-4">
            <div className="relative w-full aspect-[4/3] overflow-hidden border border-hairline-dark/80 opacity-85">
              <Image
                src={work.image}
                alt=""
                fill
                sizes="25vw"
                className="object-cover"
              />
            </div>
            <p className="font-serif text-xl md:text-2xl leading-tight text-offwhite">
              {work.title}
            </p>
            <p className="text-[11px] tracking-[0.08em] uppercase text-offwhite/55">
              {work.metric}
            </p>
          </div>

          <span className="loader-meta text-[10px] tracking-[0.12em] uppercase text-offwhite/40">
            GHÉNA ARCHIVE
          </span>
        </div>
      ))}
    </div>
  );
}
