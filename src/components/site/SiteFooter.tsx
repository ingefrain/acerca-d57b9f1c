import { Link } from "@tanstack/react-router";
import { navGroups } from "@/content/navigation";
import { reforma } from "@/content/reforma";
import { Logo } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <div className="grid gap-12 md:grid-cols-[1.3fr_repeat(4,1fr)]">
          <div>
            <Logo inverse className="h-10" />
            <p className="mt-6 max-w-xs text-sm text-navy-foreground/65">Plataforma mexicana que conecta negocios, personas y espacios físicos.</p>
          </div>
          {navGroups.map((g) => (
            <div key={g.key}>
              <p className="font-mono text-xs uppercase tracking-widest text-navy-foreground/50">{g.label}</p>
              <ul className="mt-4 space-y-2 text-sm">
                {[...(g.feature ? [g.feature] : []), ...g.items].map((it) => (
                  <li key={it.to + it.label}><Link to={it.to} className="text-navy-foreground/80 hover:text-navy-foreground">{it.label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 border-t border-navy-foreground/10 pt-8 text-xs leading-relaxed text-navy-foreground/55">
          <p>Propuesta de diseño navegable. Todas las pantallas de producto, cifras y registros mostrados son demostraciones con datos ficticios. Las funciones marcadas como “Próximamente” o “Prototipo” aún no están disponibles comercialmente.</p>
          <p className="mt-2">{reforma.disclaimer}</p>
          <p className="mt-4">© 2026 ACERCA · <Link to="/nosotros" className="underline">Nosotros</Link> · <Link to="/contacto" className="underline">Contacto</Link></p>
        </div>
      </div>
    </footer>
  );
}
