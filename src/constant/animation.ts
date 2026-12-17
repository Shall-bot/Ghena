export const ANIMATION = {
  ease: {
    architectural: "power3.out",
    tumble: "power3.inOut",
    smooth: "power2.out",
    monolithGridDraw: "cubic-bezier(0.65, 0, 0.35, 1)",
    monolithWordReveal: "cubic-bezier(0.23, 1, 0.32, 1)",
    monolithHover: "cubic-bezier(0.45, 0, 0.25, 1)",
  },
  duration: {
    fast: 0.34,
    normal: 0.7,
    slow: 1.0,
    gridDrawMs: 1850,
    wordRevealMs: 1550,
    loader: 0.9,
  },
  stagger: {
    tight: 0.04,
    normal: 0.08,
    wordMs: 45,
    lineMs: 110,
    chars: 0.015,
  },
} as const;
