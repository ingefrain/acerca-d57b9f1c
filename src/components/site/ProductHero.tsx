import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Container, Eyebrow } from "./primitives";

export function ProductHero({ title, eyebrow, lead, image, alt, children }: {
  title: string; eyebrow: string; lead: string; image: string; alt: string; children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy text-navy-foreground" aria-labelledby="page-title">
      <img src={image} alt={alt} fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover object-[65%_center]" />
      <div className="absolute inset-0 -z-10 bg-navy/70" aria-hidden />
      <Container className="py-12 md:py-20">
        <nav aria-label="Ruta de navegación" className="mb-10 text-sm text-navy-foreground/80">
          <Link to="/" className="underline-offset-4 hover:underline">Inicio</Link>
          <span aria-hidden className="mx-3">/</span><span>{title}</span>
        </nav>
        <Eyebrow dark>{eyebrow}</Eyebrow>
        <h1 id="page-title" className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-tight md:text-6xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy-foreground/90">{lead}</p>
        <div className="mt-8 flex flex-wrap items-center gap-4">{children}</div>
      </Container>
    </section>
  );
}