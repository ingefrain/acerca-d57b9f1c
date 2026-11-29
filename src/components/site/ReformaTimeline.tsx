import { useEffect, useRef } from "react";
import { reforma } from "@/content/reforma";
import { ensureGsap, MQ } from "@/animations/motion";

export function ReformaTimeline({ dark }: { dark?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const { gsap } = ensureGsap();
    const mm = gsap.matchMedia();
    mm.add(MQ.motion, () => {
      gsap.fromTo(root.querySelector("[data-line]"), { scaleX: 0 }, { scaleX: 1, ease: "none", transformOrigin: "left", scrollTrigger: { trigger: root, start: "top 80%", end: "bottom 55%", scrub: 0.6 } });
      gsap.from(root.querySelectorAll("[data-bar]"), { scaleY: 0, transformOrigin: "bottom", duration: 0.9, ease: "power3.out", stagger: 0.12, scrollTrigger: { trigger: root, start: "top 75%", once: true } });
    });
    return () => mm.revert();
  }, []);
  const max = 48;
  return (
    <figure ref={ref}>
      <div className="relative">
        <div className="grid grid-cols-5 items-end gap-2 md:gap-6">
          {reforma.timeline.map((t, i) => (
            <div key={t.year} className="flex flex-col items-start">
              <p className="font-display text-3xl font-semibold tabular-nums md:text-6xl">{t.hours}<span className="ml-1 text-sm font-medium opacity-60 md:text-lg">h</span></p>
              <div data-bar className={i === 0 ? "mt-3 w-full rounded-t-lg bg-gradient-brand" : "mt-3 w-full rounded-t-lg bg-current/15"} style={{ height: `${(t.hours / max) * 160}px` }} />
            </div>
          ))}
        </div>
        <div className="relative mt-0 h-px bg-current/20"><div data-line className="absolute inset-0 bg-gradient-brand" /></div>
        <div className="mt-3 grid grid-cols-5 gap-2 md:gap-6">
          {reforma.timeline.map((t) => <p key={t.year} className="font-mono text-sm tabular-nums opacity-70">{t.year}</p>)}
        </div>
      </div>
      <figcaption className={dark ? "mt-6 text-sm text-navy-foreground/65" : "mt-6 text-sm text-muted-foreground"}>{reforma.timelineCaption}</figcaption>
    </figure>
  );
}
