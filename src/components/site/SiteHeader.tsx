import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { navGroups, directLinks, clientAccessUrl } from "@/content/navigation";
import { Logo } from "./Logo";
import { CtaLink } from "./primitives";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => { setOpen(null); setMobile(false); }, [path]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(null); setMobile(false); } };
    const onClick = (e: MouseEvent) => { if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(null); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("keydown", onKey); document.removeEventListener("click", onClick); };
  }, []);

  return (
    <header className={cn("sticky top-0 z-50 border-b transition-colors duration-(--dur-base)", scrolled || mobile ? "border-border bg-background/95 backdrop-blur-md" : "border-transparent bg-background/70 backdrop-blur-sm")}>
      <a href="#contenido" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-card focus:px-4 focus:py-2">Saltar al contenido</a>
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-5 md:px-8">
        <Link to="/" aria-label="Inicio ACERCA" className="shrink-0"><Logo className="h-8 md:h-9" /></Link>

        <nav ref={navRef} aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navGroups.map((g) => (
              <li key={g.key} className="relative" onMouseEnter={() => setOpen(g.key)} onMouseLeave={() => setOpen(null)}>
                <Button
                  variant="ghost"
                  type="button"
                  aria-expanded={open === g.key}
                  aria-controls={`menu-${g.key}`}
                  onClick={() => setOpen(open === g.key ? null : g.key)}
                  className="inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium text-foreground/80 hover:text-foreground"
                >
                  {g.label}
                  <ChevronDown aria-hidden className={cn("size-3.5 transition-transform duration-(--dur-fast)", open === g.key && "rotate-180")} />
                </Button>
                <div id={`menu-${g.key}`} hidden={open !== g.key} className="absolute left-1/2 top-full w-[34rem] -translate-x-1/2 pt-3">
                  <div className="grid grid-cols-[1fr_1.3fr] gap-2 rounded-2xl border bg-popover p-2 shadow-soft">
                    {g.feature ? (
                      <Link to={g.feature.to} className="flex flex-col justify-end rounded-xl bg-navy p-5 text-navy-foreground bg-ambient">
                        <span className="font-display text-lg font-semibold">{g.feature.label}</span>
                        <span className="mt-1 text-sm text-navy-foreground/70">{g.feature.description}</span>
                      </Link>
                    ) : (
                      <div className="rounded-xl bg-surface p-5 text-sm text-muted-foreground">Soluciones pensadas para la operación de cada sector.</div>
                    )}
                    <ul className="flex flex-col">
                      {g.items.map((it) => (
                        <li key={it.to + it.label}>
                          <Link to={it.to} className="block rounded-lg px-3 py-2.5 hover:bg-muted">
                            <span className="block text-sm font-medium">{it.label}</span>
                            {it.description && <span className="block text-xs text-muted-foreground">{it.description}</span>}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            ))}
            {directLinks.map((l) => (
              <li key={l.to}><Link to={l.to} className="rounded-full px-3 py-2 text-sm font-medium text-foreground/80 hover:text-foreground" activeProps={{ className: "text-primary" }}>{l.label}</Link></li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a href={clientAccessUrl} className="inline-flex items-center gap-1 text-sm font-medium text-foreground/80 hover:text-foreground">
            Acceso a clientes <ArrowUpRight aria-hidden className="size-3.5" />
          </a>
          <CtaLink to="/checador" size="sm">Conocer Checador</CtaLink>
        </div>

        <Button variant="outline" size="icon" type="button" className="size-10 rounded-full lg:hidden" aria-expanded={mobile} aria-controls="menu-movil" aria-label={mobile ? "Cerrar menú" : "Abrir menú"} onClick={() => setMobile(!mobile)}>
          {mobile ? <X className="size-5" /> : <Menu className="size-5" />}
        </Button>
      </div>

      <div id="menu-movil" hidden={!mobile} className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t bg-background lg:hidden">
        <nav aria-label="Móvil" className="mx-auto max-w-7xl px-5 py-6">
          {navGroups.map((g) => (
            <details key={g.key} className="group border-b py-2">
              <summary className="flex cursor-pointer list-none items-center justify-between py-2 font-display text-lg font-semibold">
                {g.label}<ChevronDown aria-hidden className="size-4 transition-transform group-open:rotate-180" />
              </summary>
              <ul className="pb-2">
                {[...(g.feature ? [g.feature] : []), ...g.items].map((it) => (
                  <li key={it.to + it.label}><Link to={it.to} className="block py-2 text-muted-foreground hover:text-foreground">{it.label}</Link></li>
                ))}
              </ul>
            </details>
          ))}
          <Link to="/" className="block border-b py-4 font-display text-lg font-semibold">Inicio</Link>
          <a href={clientAccessUrl} className="block py-4 text-muted-foreground">Acceso a clientes</a>
          <CtaLink to="/checador" className="mt-2 w-full">Conocer Checador</CtaLink>
        </nav>
      </div>
    </header>
  );
}
