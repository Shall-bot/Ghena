"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsap";
import { HERO_CONTENT, NAV_ITEMS } from "@/constant/content";
import { useUIStore } from "@/store/useUIStore";

const HEADLINE_LINES = [
  ["Brutalist", "concrete", "&", "flora,"],
  ["shaped", "for", "passive", "climate."],
] as const;

const SUBTITLE_WORDS = HERO_CONTENT.subtitle.split(" ");

interface PrincipleCard {
  id: string;
  bgClass: string;
  eyebrow: string;
  title: string;
  desc: string;
  metric: string;
}

const PRINCIPLES: readonly PrincipleCard[] = [
  {
    id: "windcatcher",
    bgClass: "bg-[#232B26]",
    eyebrow: "",
    title: "Windcatcher",
    desc: "Funnels cool high-altitude breeze down.",
    metric: "",
  },
  {
    id: "solar-chimney",
    bgClass: "bg-[#1D1D1B]",
    eyebrow: "",
    title: "Solar Chimney",
    desc: "Pulls warm indoor air upward and out.",
    metric: "",
  },
  {
    id: "thermal-mass",
    bgClass: "bg-[#3E4F41]",
    eyebrow: "",
    title: "Thermal Mass",
    desc: "Concrete absorbs daytime heat slowly.",
    metric: "",
  },
  {
    id: "green-facade",
    bgClass: "bg-[#252A26]",
    eyebrow: "",
    title: "Green Facade",
    desc: "Living plants shield glass from sun.",
    metric: "",
  },
];

function PrincipleIllustration({ id }: { id: string }) {
  if (id === "windcatcher") {
    return (
      <svg viewBox="0 0 280 280" fill="none" className="w-full h-auto block" aria-hidden="true">
        <rect width="280" height="280" fill="#ECEAE2" />
        <path d="M10 218L140 143L270 218M10 180L140 105L270 180M45 258L235 148M235 258L45 148" stroke="#1D1D1B" strokeOpacity="0.10" strokeWidth="0.8" />
        <polygon points="140,148 246,209 140,270 34,209" fill="#D8DDD4" stroke="#1D1D1B" strokeWidth="1.2" />
        <polygon points="34,209 140,270 140,280 34,219" fill="#C5CEC2" stroke="#1D1D1B" strokeWidth="1.2" />
        <polygon points="246,209 140,270 140,280 246,219" fill="#AEB9AB" stroke="#1D1D1B" strokeWidth="1.2" />
        <path d="M87,178 L193,239 M193,178 L87,239" stroke="#1D1D1B" strokeOpacity="0.35" strokeWidth="0.8" />
        <path d="M38,207 V188 L140,129 L242,188 V207 M72,188 V169 M106,168 V149 M174,168 V149 M208,188 V169" stroke="#1D1D1B" strokeOpacity="0.55" strokeWidth="0.9" />
        <polygon points="64,176 98,195 76,208 42,189" fill="#D8DDD4" stroke="#1D1D1B" strokeWidth="1" />
        <polygon points="42,189 76,208 76,222 42,203" fill="#C5CEC2" stroke="#1D1D1B" strokeWidth="1" />
        <polygon points="98,195 76,208 76,222 98,209" fill="#AEB9AB" stroke="#1D1D1B" strokeWidth="1" />
        <path d="M68,192 V174" stroke="#3D493F" strokeWidth="2" />
        <circle cx="56" cy="166" r="14" fill="#8FA58E" stroke="#1D1D1B" strokeWidth="0.9" />
        <circle cx="74" cy="158" r="16" fill="#7D967D" stroke="#1D1D1B" strokeWidth="0.9" />
        <circle cx="82" cy="172" r="12" fill="#6F8770" stroke="#1D1D1B" strokeWidth="0.9" />
        <circle cx="64" cy="174" r="11" fill="#8FA58E" stroke="#1D1D1B" strokeWidth="0.9" />
        <rect x="96" y="40" width="96" height="162" fill="#6F8770" fillOpacity="0.12" stroke="#3F5442" strokeWidth="1.2" strokeDasharray="4 3" />
        <polygon points="144,54 180,75 144,96 108,75" fill="#D8DDD4" stroke="#1D1D1B" strokeWidth="1.2" />
        <polygon points="144,61 170,76 144,91 118,76" fill="#3D493F" stroke="#1D1D1B" strokeWidth="0.9" />
        <polygon points="108,75 144,96 144,192 108,171" fill="#C5CEC2" stroke="#1D1D1B" strokeWidth="1.2" />
        <polygon points="180,75 144,96 144,192 180,171" fill="#AEB9AB" stroke="#1D1D1B" strokeWidth="1.2" />
        <path d="M108,136 L144,157 L180,136 M126,86 V181 M162,86 V181" stroke="#1D1D1B" strokeOpacity="0.4" strokeWidth="0.8" />
        <polygon points="113,88 139,103 139,128 113,113" fill="#3D493F" stroke="#1D1D1B" strokeWidth="0.9" />
        <path d="M113,94 L139,109 M113,100 L139,115 M113,106 L139,121" stroke="#D8DDD4" strokeWidth="1.1" />
        <polygon points="149,103 175,88 175,113 149,128" fill="#3D493F" stroke="#1D1D1B" strokeWidth="0.9" />
        <path d="M149,109 L175,94 M149,115 L175,100 M149,121 L175,106" stroke="#D8DDD4" strokeWidth="1.1" />
        <path d="M36,48 H126 V128" stroke="#3F5442" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M119,120 L126,130 L133,120" stroke="#3F5442" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <polygon points="172,190 218,216 196,229 150,203" fill="#AEB9AB" stroke="#1D1D1B" strokeWidth="1" />
      </svg>
    );
  }
  if (id === "solar-chimney") {
    return (
      <svg viewBox="0 0 280 280" fill="none" className="w-full h-auto block" aria-hidden="true">
        <rect width="280" height="280" fill="#ECEAE2" />
        <path d="M10 218L140 143L270 218M10 180L140 105L270 180M45 258L235 148M235 258L45 148" stroke="#1D1D1B" strokeOpacity="0.10" strokeWidth="0.8" />
        <polygon points="132,146 244,210 132,274 20,210" fill="#D8DDD4" stroke="#1D1D1B" strokeWidth="1.2" />
        <polygon points="20,210 132,274 132,280 20,216" fill="#C5CEC2" stroke="#1D1D1B" strokeWidth="1.2" />
        <polygon points="244,210 132,274 132,280 244,216" fill="#AEB9AB" stroke="#1D1D1B" strokeWidth="1.2" />
        <path d="M76,178 L188,242 M188,178 L76,242" stroke="#1D1D1B" strokeOpacity="0.32" strokeWidth="0.8" />
        <polygon points="82,196 122,219 102,230 62,207" fill="#CFDAD2" stroke="#1D1D1B" strokeWidth="1" />
        <path d="M76,204 L106,221" stroke="#F6F5F0" strokeWidth="1.2" />
        <path d="M24,208 V190 L132,128 L240,190 V208 M60,186 V168 M96,165 V147 M168,165 V147 M204,186 V168" stroke="#1D1D1B" strokeOpacity="0.55" strokeWidth="0.9" />
        <polygon points="56,184 82,199 66,208 40,193" fill="#D8DDD4" stroke="#1D1D1B" strokeWidth="0.9" />
        <circle cx="58" cy="180" r="11" fill="#7D967D" stroke="#1D1D1B" strokeWidth="0.9" />
        <circle cx="69" cy="186" r="9" fill="#6F8770" stroke="#1D1D1B" strokeWidth="0.9" />
        <rect x="118" y="34" width="84" height="168" fill="#6F8770" fillOpacity="0.12" stroke="#3F5442" strokeWidth="1.2" strokeDasharray="4 3" />
        <polygon points="160,46 188,62 160,78 132,62" fill="#D8DDD4" stroke="#1D1D1B" strokeWidth="1.2" />
        <polygon points="160,52 180,63 160,74 140,63" fill="#3D493F" stroke="#1D1D1B" strokeWidth="0.9" />
        <polygon points="132,62 160,78 160,190 132,174" fill="#C5CEC2" stroke="#1D1D1B" strokeWidth="1.2" />
        <polygon points="188,62 160,78 160,190 188,174" fill="#AEB9AB" stroke="#1D1D1B" strokeWidth="1.2" />
        <polygon points="165,84 183,74 183,164 165,174" fill="#3D493F" stroke="#1D1D1B" strokeWidth="0.9" />
        <path d="M165,104 L183,94 M165,124 L183,114 M165,144 L183,134 M132,118 L160,134" stroke="#D8DDD4" strokeOpacity="0.5" strokeWidth="0.9" />
        <circle cx="236" cy="54" r="13" fill="#8FA58E" fillOpacity="0.35" stroke="#3F5442" strokeWidth="1.2" />
        <path d="M236,34 V38 M236,70 V74 M216,54 H220 M252,54 H256 M221,40 L224,43 M248,65 L251,68" stroke="#3F5442" strokeWidth="1.1" />
        <path d="M218,64 L186,84 M222,74 L186,98" stroke="#3F5442" strokeWidth="1.2" strokeDasharray="3 2" />
        <path d="M160,62 V20 H212" stroke="#3F5442" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M153,30 L160,20 L167,30" stroke="#3F5442" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (id === "thermal-mass") {
    return (
      <svg viewBox="0 0 280 280" fill="none" className="w-full h-auto block" aria-hidden="true">
        <rect width="280" height="280" fill="#ECEAE2" />
        <path d="M10 232L140 157L270 232M10 194L140 119L270 194" stroke="#1D1D1B" strokeOpacity="0.10" strokeWidth="0.8" />
        <polygon points="140,148 244,208 140,268 36,208" fill="#D8DDD4" stroke="#1D1D1B" strokeWidth="1.2" />
        <polygon points="36,208 140,268 140,276 36,216" fill="#C5CEC2" stroke="#1D1D1B" strokeWidth="1.2" />
        <polygon points="244,208 140,268 140,276 244,216" fill="#AEB9AB" stroke="#1D1D1B" strokeWidth="1.2" />
        <polygon points="140,186 174,205 140,224 106,205" fill="#C5CEC2" stroke="#1D1D1B" strokeWidth="1" />
        <path d="M114,210 V228 M140,224 V242 M166,210 V228" stroke="#1D1D1B" strokeWidth="1" />
        <polygon points="184,186 202,196 184,206 166,196" fill="#8FA58E" stroke="#1D1D1B" strokeWidth="0.9" />
        <polygon points="140,86 232,139 232,201 140,148" fill="#AEB9AB" fillOpacity="0.6" stroke="#1D1D1B" strokeWidth="1" />
        <polygon points="48,136 60,143 60,212 48,205" fill="#C5CEC2" stroke="#1D1D1B" strokeWidth="1.1" />
        <polygon points="60,143 72,136 72,205 60,212" fill="#AEB9AB" stroke="#1D1D1B" strokeWidth="1.1" />
        <polygon points="132,184 144,191 144,260 132,253" fill="#C5CEC2" stroke="#1D1D1B" strokeWidth="1.1" />
        <polygon points="144,191 156,184 156,253 144,260" fill="#AEB9AB" stroke="#1D1D1B" strokeWidth="1.1" />
        <polygon points="216,136 228,143 228,212 216,205" fill="#C5CEC2" stroke="#1D1D1B" strokeWidth="1.1" />
        <rect x="24" y="48" width="232" height="132" fill="#6F8770" fillOpacity="0.10" stroke="#3F5442" strokeWidth="1.2" strokeDasharray="4 3" />
        <polygon points="140,60 248,122 140,184 32,122" fill="#D8DDD4" stroke="#1D1D1B" strokeWidth="1.3" />
        <polygon points="32,122 140,184 140,198 32,136" fill="#C5CEC2" stroke="#1D1D1B" strokeWidth="1.3" />
        <polygon points="248,122 140,184 140,198 248,136" fill="#AEB9AB" stroke="#1D1D1B" strokeWidth="1.3" />
        <path d="M86,91 L194,153 M194,91 L86,153" stroke="#1D1D1B" strokeOpacity="0.35" strokeWidth="0.8" />
        <path d="M100,32 L114,56 M140,26 V56 M180,32 L166,56" stroke="#3F5442" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M110,50 L115,57 L120,49 M135,49 L140,57 L145,49 M160,49 L165,57 L170,49" stroke="#3F5442" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 280 280" fill="none" className="w-full h-auto block" aria-hidden="true">
      <rect width="280" height="280" fill="#ECEAE2" />
      <path d="M10 226L140 151L270 226M10 188L140 113L270 188" stroke="#1D1D1B" strokeOpacity="0.10" strokeWidth="0.8" />
      <polygon points="140,152 240,210 140,268 40,210" fill="#D8DDD4" stroke="#1D1D1B" strokeWidth="1.2" />
      <polygon points="40,210 140,268 140,276 40,218" fill="#C5CEC2" stroke="#1D1D1B" strokeWidth="1.2" />
      <polygon points="240,210 140,268 140,276 240,218" fill="#AEB9AB" stroke="#1D1D1B" strokeWidth="1.2" />
      <polygon points="54,104 140,154 140,250 54,200" fill="#CFDAD2" stroke="#1D1D1B" strokeWidth="1.1" />
      <path d="M54,152 L140,202 M97,129 V225 M72,130 L88,164 M112,154 L128,188" stroke="#1D1D1B" strokeOpacity="0.45" strokeWidth="0.9" />
      <polygon points="140,154 226,104 226,200 140,250" fill="#C3D1C7" stroke="#1D1D1B" strokeWidth="1.1" />
      <path d="M140,202 L226,152 M183,129 V225" stroke="#1D1D1B" strokeOpacity="0.45" strokeWidth="0.9" />
      <polygon points="140,54 234,108 140,162 46,108" fill="#D8DDD4" stroke="#1D1D1B" strokeWidth="1.2" />
      <polygon points="46,108 140,162 140,174 46,120" fill="#C5CEC2" stroke="#1D1D1B" strokeWidth="1.2" />
      <polygon points="234,108 140,162 140,174 234,120" fill="#AEB9AB" stroke="#1D1D1B" strokeWidth="1.2" />
      <rect x="44" y="88" width="110" height="168" fill="#6F8770" fillOpacity="0.10" stroke="#3F5442" strokeWidth="1.2" strokeDasharray="4 3" />
      <polygon points="154,158 162,153 162,244 154,249" fill="#C5CEC2" stroke="#1D1D1B" strokeWidth="1" />
      <polygon points="174,146 182,141 182,232 174,237" fill="#C5CEC2" stroke="#1D1D1B" strokeWidth="1" />
      <polygon points="194,134 202,129 202,220 194,225" fill="#C5CEC2" stroke="#1D1D1B" strokeWidth="1" />
      <polygon points="48,148 134,198 134,210 48,160" fill="#C5CEC2" stroke="#1D1D1B" strokeWidth="1" />
      <circle cx="64" cy="144" r="12" fill="#8FA58E" stroke="#1D1D1B" strokeWidth="0.9" />
      <circle cx="80" cy="154" r="14" fill="#6F8770" stroke="#1D1D1B" strokeWidth="0.9" />
      <circle cx="98" cy="166" r="12" fill="#8FA58E" stroke="#1D1D1B" strokeWidth="0.9" />
      <circle cx="116" cy="176" r="13" fill="#4D614F" stroke="#1D1D1B" strokeWidth="0.9" />
      <circle cx="74" cy="196" r="11" fill="#6F8770" stroke="#1D1D1B" strokeWidth="0.9" />
      <circle cx="94" cy="208" r="13" fill="#8FA58E" stroke="#1D1D1B" strokeWidth="0.9" />
      <circle cx="114" cy="218" r="11" fill="#6F8770" stroke="#1D1D1B" strokeWidth="0.9" />
      <path d="M20,124 L48,140 M20,154 L48,170" stroke="#3F5442" strokeWidth="1.6" strokeDasharray="3 2" />
    </svg>
  );
}

export function HowItCoolsOverlay() {
  const howItCoolsOpen = useUIStore((s) => s.howItCoolsOpen);
  const setHowItCoolsOpen = useUIStore((s) => s.setHowItCoolsOpen);
  const [mounted, setMounted] = useState(false);
  const [scrollbarW, setScrollbarW] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const closingRef = useRef(false);

  useEffect(() => {
    if (howItCoolsOpen) {
      closingRef.current = false;
      setScrollbarW(Math.max(0, window.innerWidth - document.documentElement.clientWidth));
      setMounted(true);
    }
  }, [howItCoolsOpen]);

  useLayoutEffect(() => {
    if (!mounted || !rootRef.current) return;

    const ctx = gsap.context(() => {
      if (howItCoolsOpen) {
        gsap.set(".page-drop-backdrop", { opacity: 0 });
        gsap.set(".page-drop-hero-mini", { scale: 1, y: 0, opacity: 1 });
        gsap.set(".page-drop-card", { yPercent: -120 });

        gsap.to(".page-drop-backdrop", {
          opacity: 1,
          duration: 0.35,
          ease: "power2.out",
        });
        gsap.to(".page-drop-hero-mini", {
          scale: 0.36,
          y: "52vh",
          duration: 0.85,
          ease: "power4.inOut",
        });
        gsap.to(".page-drop-card", {
          yPercent: 0,
          duration: 0.85,
          stagger: 0.075,
          ease: "power4.inOut",
        });
      }
    }, rootRef);

    return () => ctx.revert();
  }, [mounted, howItCoolsOpen]);

  const handleClose = () => {
    if (closingRef.current) return;
    closingRef.current = true;
    if (!rootRef.current) {
      setHowItCoolsOpen(false);
      setMounted(false);
      return;
    }
    const ctx = gsap.context(() => {
      gsap.killTweensOf([".page-drop-card", ".page-drop-hero-mini", ".page-drop-backdrop"]);
      const tl = gsap.timeline({
        onComplete: () => {
          setHowItCoolsOpen(false);
          setMounted(false);
          closingRef.current = false;
        },
      });
      tl.to(".page-drop-card", {
        yPercent: -120,
        duration: 0.62,
        stagger: { each: 0.045, from: "end" },
        ease: "power3.inOut",
      })
        .to(
          ".page-drop-hero-mini",
          {
            scale: 1,
            y: 0,
            duration: 0.72,
            ease: "power4.inOut",
          },
          0
        )
        .to(
          ".page-drop-backdrop",
          {
            opacity: 0,
            duration: 0.25,
            ease: "power2.out",
          },
          0.48
        );
    }, rootRef);
    return () => ctx.revert();
  };

  useEffect(() => {
    if (!mounted) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (Math.abs(e.deltaY) > 4) {
        handleClose();
      }
    };
    const onTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      handleClose();
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchmove", onTouchMove);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mounted]);

  if (!mounted) return null;

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label="How the house cools itself — 4 passive principles"
      className="fixed inset-0 z-50 overflow-hidden"
    >
      {/* Stone backdrop (#E6E4DC) starting opacity-0 to prevent any 1-frame flash */}
      <div className="page-drop-backdrop opacity-0 absolute inset-0 bg-[#E6E4DC]" />

      {/* Shrunken Hero replica at bottom center matching exact clientWidth (zero 15px/1px jump) */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{ paddingRight: scrollbarW }}
      >
        <div
          onClick={handleClose}
          className="page-drop-hero-mini pointer-events-auto relative w-full h-full bg-offwhite ring-1 ring-charcoal/15 hover:ring-[#4A6B53] transition-[box-shadow] duration-200 overflow-hidden flex flex-col justify-between cursor-pointer origin-center"
        >
          {/* Mini Navbar matching Navbar.tsx 1:1 */}
          <div className="w-full px-5 md:px-10 lg:px-14 h-16 border-b border-hairline flex items-center justify-between bg-offwhite/90">
            <span className="font-serif text-[28px] leading-none tracking-tight text-charcoal">{HERO_CONTENT.brand}</span>
            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-charcoal/80">
              {NAV_ITEMS.map((item) => (
                <span key={item.href}>{item.label}</span>
              ))}
            </div>
            <span className="text-sm font-medium text-charcoal">{HERO_CONTENT.cta}</span>
          </div>

          {/* Mini Hero Content matching HeroSection.tsx 1:1 */}
          <div className="relative flex-1 overflow-hidden">
            <Image
              src={HERO_CONTENT.image}
              alt=""
              fill
              unoptimized
              sizes="100vw"
              className="object-cover object-left-bottom"
            />
            <img
              src="/svg/hero-stabilo.svg"
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover object-left-bottom mix-blend-multiply pointer-events-none"
            />
            <div className="relative z-20 w-full flex justify-end px-5 md:px-10 lg:px-0 pt-6 lg:pt-0">
              <div className="w-full lg:w-[645px] bg-offwhite lg:border-l lg:border-b border-hairline lg:px-14 lg:py-12 py-6">
                <p className="font-serif text-[clamp(2.2rem,3.4vw,3.15rem)] leading-[1.15] tracking-[0.01em] text-charcoal">
                  {HEADLINE_LINES.map((line, lIdx) => (
                    <span key={lIdx} className="block">
                      {line.map((word, wIdx) => (
                        <span
                          key={`${lIdx}-${wIdx}`}
                          className="inline-block overflow-hidden align-bottom mr-[0.24em] last:mr-0 pb-[0.06em]"
                        >
                          <span className="inline-block">{word}</span>
                        </span>
                      ))}
                    </span>
                  ))}
                </p>
                <p className="mt-5 text-[15px] leading-[1.7] text-muted max-w-[520px]">
                  {SUBTITLE_WORDS.map((word, idx) => (
                    <span
                      key={idx}
                      className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0"
                    >
                      <span className="inline-block">{word}</span>
                    </span>
                  ))}
                </p>
                <span className="mt-6 inline-flex items-center justify-center bg-white text-[#1D1D1B] px-6 py-3 text-sm font-medium tracking-[0.005em] border border-[#1D1D1B]/25">
                  {HERO_CONTENT.howItCoolsBtn}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Top 4-Column Gallery Banners (centered isometric on #ECEAE2 + dark caption band, stroke-only hover) */}
      <div className="relative z-20 w-full px-5 md:px-10 lg:px-14 pt-6 grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
        {PRINCIPLES.map((item) => (
          <div
            key={item.id}
            className="page-drop-card bg-[#ECEAE2] border-[1.5px] border-[#1D1D1B]/15 hover:border-[#4A6B53] transition-colors duration-[340ms] [transition-timing-function:cubic-bezier(0.45,0,0.25,1)] flex flex-col justify-between overflow-hidden min-h-[520px] lg:h-[75vh] max-h-[820px]"
          >
            {/* Centered Isometric Architectural Drawing */}
            <div className="flex-1 w-full flex items-center justify-center p-6">
              <div className="w-full max-w-[290px]">
                <PrincipleIllustration id={item.id} />
              </div>
            </div>

            {/* Dark Architectural Caption Band */}
            <div className={`${item.bgClass} px-6 py-5 space-y-1.5`}>
              <h2 className="font-serif text-[30px] xl:text-[34px] leading-[1.12] text-[#F6F5F0]">
                {item.title}
              </h2>
              <p className="text-[12.5px] leading-[1.5] text-[#C8C5BC]">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
