import { useEffect, useRef } from "react";
import { ArrowDown } from "lucide-react";
import heroImg from "@/assets/photo-residente-obra.jpg";
import { CtaLink, DemoTag, StatusBadge } from "@/components/site/primitives";
import { PunchCard } from "@/components/site/mocks";
import { ensureGsap, MQ, EASE } from "@/animations/motion";
import { checadorStatus } from "@/content/status";

export function HomeHero() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const { gsap } = ensureGsap();
    const mm = gsap.matchMedia();
    mm.add(MQ.motion, () => {
      const tl = gsap.timeline({ defaults: { ease: EASE.out } });
      tl.from("[data-hero-line]", { yPercent: 110, duration: 1, stagger: 0.09 })
        .from("[data-hero-fade]", { y: 16, autoAlpha: 0, duration: 0.7, stagger: 0.08 }, "-=0.5")
        .fromTo("[data-hero-photo]", { clipPath: "inset(0 0 0 100% round 28px)" }, { clipPath: "inset(0 0 0 0% round 28px)", duration: 1.3, ease: "expo.inOut" }, 0.1)
        .from("[data-hero-card]", { y: 40, autoAlpha: 0, duration: 0.8, stagger: 0.15 }, "-=0.5");
      gsap.to("[data-hero-float]", { y: -8, duration: 2.6, ease: "sine.inOut", yoyo: true, repeat: -1 });
    }, root);
    return () => mm.revert();
  }, []);

  return (
    <section ref={ref} className="relative overflow-hidden bg-ambient pb-16 pt-10 md:pb-24 md:pt-16" aria-labelledby="hero-title">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 md:px-8 lg:grid-cols-[1.05fr_1fr] lg:items-center">
        <div className="relative z-10">
          <div data-hero-fade className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Checador Acerca</span>
            <StatusBadge status={checadorStatus} />
          </div>
          <h1 id="hero-title" className="mt-6 font-display-tight text-[2.6rem] font-semibold sm:text-6xl xl:text-[5.4rem]">
            <span className="block overflow-hidden pb-1"><span data-hero-line className="block">El trabajo no siempre</span></span>
            <span className="block overflow-hidden pb-1"><span data-hero-line className="block">ocurre en una oficina.</span></span>
            <span className="block overflow-hidden pb-2"><span data-hero-line className="block text-gradient-brand">Tu control de asistencia</span></span>
            <span className="block overflow-hidden pb-1"><span data-hero-line className="block text-gradient-brand">tampoco debería.</span></span>
          </h1>
          <p data-hero-fade className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Checador Acerca está diseñado para organizar las jornadas de tus trabajadores, administrar múltiples centros de trabajo y ayudarte a preparar tu empresa para las nuevas obligaciones laborales.
          </p>
          <div data-hero-fade className="mt-9 flex flex-wrap gap-3">
            <CtaLink to="/checador" size="lg">Conocer Checador Acerca</CtaLink>
            <CtaLink to="/" hash="como-funciona" variant="secondary" size="lg">Descubrir cómo funciona <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" /></CtaLink>
          </div>
        </div>

        <div className="relative">
          <div data-hero-photo className="relative overflow-hidden rounded-[28px]">
            <img src={heroImg} alt="Residente de obra con casco y chaleco consultando su teléfono en una construcción" width={1600} height={1072} fetchPriority="high" className="aspect-[4/5] w-full object-cover object-[70%_center] sm:aspect-[4/3] lg:aspect-[4/5]" />
            <div className="absolute inset-0 bg-linear-to-t from-navy/50 via-transparent to-transparent" aria-hidden />
          </div>
          <div data-hero-card className="absolute -bottom-6 left-4 w-64 sm:left-[-2rem] lg:left-[-4rem]">
            <div data-hero-float>
              <DemoTag className="mb-2">Pantalla de demostración</DemoTag>
              <PunchCard state="registered" />
            </div>
          </div>
          <div data-hero-card className="absolute right-4 top-4 hidden rounded-2xl border bg-card/95 px-4 py-3 text-xs shadow-soft sm:block">
            <p className="font-semibold">Obra Norte</p>
            <p className="text-muted-foreground">23 en jornada · 2 en descanso</p>
            <p className="mt-1 font-mono text-[10px] uppercase text-primary">Datos ficticios</p>
          </div>
        </div>
      </div>
    </section>
  );
}
