/**
 * GSAP motion layer. Declarative data-attributes keep markup portable to Laravel/Blade:
 *   data-reveal            fade + rise when entering viewport
 *   data-stagger           children reveal in sequence
 *   data-mask              photo reveal with clip-path mask
 *   data-parallax="0.15"   moderate parallax (desktop only)
 *   data-counter="128"     counts up (only for fictitious demo values)
 * Everything is skipped under prefers-reduced-motion; content is fully visible without JS.
 */
import { useEffect, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export const DURATION = { fast: 0.18, base: 0.7, slow: 1.1 } as const;
export const EASE = { out: "power3.out", inOut: "power2.inOut", expo: "expo.out" } as const;
export const MQ = {
  motion: "(prefers-reduced-motion: no-preference)",
  desktop: "(min-width: 768px)",
} as const;

let registered = false;
export function ensureGsap() {
  if (!registered && typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }
  return { gsap, ScrollTrigger };
}

export function useScrollMotion(scope: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = scope.current;
    if (!root) return;
    ensureGsap();
    const mm = gsap.matchMedia();
    mm.add(
      MQ,
      (ctx) => {
        const { motion, desktop } = ctx.conditions as { motion: boolean; desktop: boolean };
        if (!motion) return;
        const q = (sel: string) => gsap.utils.toArray<HTMLElement>(sel, root);

        q("[data-reveal]").forEach((el) => {
          gsap.from(el, {
            y: desktop ? 32 : 16, autoAlpha: 0, duration: DURATION.base, ease: EASE.out,
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          });
        });
        q("[data-stagger]").forEach((el) => {
          gsap.from(el.children, {
            y: 24, autoAlpha: 0, duration: DURATION.base, ease: EASE.out, stagger: 0.08,
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          });
        });
        q("[data-mask]").forEach((el) => {
          gsap.fromTo(el, { clipPath: "inset(12% 8% 12% 8% round 24px)" }, {
            clipPath: "inset(0% 0% 0% 0% round 24px)", duration: DURATION.slow, ease: EASE.expo,
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          });
        });
        if (desktop) {
          q("[data-parallax]").forEach((el) => {
            const f = Number(el.dataset["parallax"] ?? "0.12");
            gsap.fromTo(el, { yPercent: -f * 50 }, {
              yPercent: f * 50, ease: "none",
              scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
            });
          });
        }
        q("[data-counter]").forEach((el) => {
          const target = Number(el.dataset["counter"] ?? "0");
          const obj = { v: 0 };
          gsap.to(obj, {
            v: target, duration: 1.4, ease: EASE.out,
            onUpdate: () => { el.textContent = Math.round(obj.v).toString(); },
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          });
        });
      },
    );
    return () => mm.revert();
  }, [scope]);
}
