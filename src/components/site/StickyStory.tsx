import { useEffect, useRef, useState, type ReactNode } from "react";
import { ensureGsap, MQ } from "@/animations/motion";
import { cn } from "@/lib/utils";

export type StoryStep = { kicker: string; title: string; body: ReactNode; visual: ReactNode };

/**
 * Scroll storytelling without hijacking: text scrolls normally, the visual column is CSS-sticky
 * on desktop and steps activate via ScrollTrigger. On mobile each visual renders inline.
 */
export function StickyStory({ steps, dark, visualClassName }: { steps: StoryStep[]; dark?: boolean; visualClassName?: string }) {
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const { gsap, ScrollTrigger } = ensureGsap();
    const mm = gsap.matchMedia();
    mm.add(MQ.desktop, () => {
      const els = gsap.utils.toArray<HTMLElement>("[data-story-step]", root);
      els.forEach((el, i) => {
        ScrollTrigger.create({ trigger: el, start: "top 55%", end: "bottom 55%", onToggle: (self) => { if (self.isActive) setActive(i); } });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={ref} className="grid gap-10 md:grid-cols-2 md:gap-16">
      <ol className="relative">
        {steps.map((s, i) => (
          <li key={s.title} data-story-step className="md:flex md:min-h-[72vh] md:items-center">
            <div className={cn("transition-opacity duration-(--dur-base) md:py-10", active === i ? "md:opacity-100" : "md:opacity-35")}>
              <p className={cn("font-mono text-xs uppercase tracking-[0.2em]", dark ? "text-navy-foreground/60" : "text-primary")}>
                {String(i + 1).padStart(2, "0")} · {s.kicker}
              </p>
              <h3 className="mt-3 font-display-tight text-3xl font-semibold md:text-4xl">{s.title}</h3>
              <div className={cn("mt-4 max-w-md text-base leading-relaxed", dark ? "text-navy-foreground/75" : "text-muted-foreground")}>{s.body}</div>
              <div className="mt-8 flex justify-center md:hidden">{s.visual}</div>
            </div>
          </li>
        ))}
      </ol>
      <div className="hidden md:block">
        <div className={cn("sticky top-24 flex h-[calc(100vh-8rem)] items-center justify-center", visualClassName)}>
          <div className="absolute left-0 top-1/2 h-48 w-px -translate-y-1/2 bg-current/15" aria-hidden>
            <div className="w-px bg-gradient-brand transition-[height] duration-(--dur-base)" style={{ height: `${((active + 1) / steps.length) * 100}%` }} />
          </div>
          {steps.map((s, i) => (
            <div key={s.title} aria-hidden={active !== i}
              className={cn("absolute inset-0 flex items-center justify-center transition-[opacity,transform] duration-(--dur-slow) ease-brand", active === i ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0")}>
              {s.visual}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
