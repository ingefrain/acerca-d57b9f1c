import { AlertTriangle, Info } from "lucide-react";
import { demoIncidents, demoKpis, demoWeek, demoWorkers, type DemoWorkerStatus } from "@/data/demo";
import { DemoTag } from "./primitives";
import { cn } from "@/lib/utils";

const statusStyle: Record<DemoWorkerStatus, { label: string; cls: string }> = {
  "en-jornada": { label: "En jornada", cls: "bg-success-soft text-success" },
  descanso: { label: "Descanso abierto", cls: "bg-secondary text-secondary-foreground" },
  incompleta: { label: "Incompleta", cls: "bg-warning-soft text-warning" },
  offline: { label: "Offline · pendiente", cls: "bg-warning-soft text-warning" },
  finalizada: { label: "Finalizada", cls: "bg-muted text-muted-foreground" },
};

export function DashboardMock() {
  const max = Math.max(...demoWeek.map((d) => d.value));
  return (
    <div className="overflow-hidden rounded-3xl border bg-card text-card-foreground shadow-lift">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b bg-surface px-5 py-3">
        <div className="flex items-center gap-2" aria-hidden><span className="size-2.5 rounded-full bg-destructive/60" /><span className="size-2.5 rounded-full bg-warning/60" /><span className="size-2.5 rounded-full bg-success/60" /></div>
        <p className="text-sm font-medium">Panel · Constructora Demo S.A. de C.V.</p>
        <DemoTag />
      </div>
      <div className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
        {demoKpis.map((k) => (
          <div key={k.key} className="bg-card p-4">
            <p className="text-xs text-muted-foreground">{k.label}</p>
            <p className={cn("mt-1 font-display text-3xl font-semibold tabular-nums", k.tone === "warning" && "text-warning", k.tone === "info" && "text-brand-blue")}>
              <span data-counter={k.value}>{k.value}</span>
            </p>
          </div>
        ))}
      </div>
      <div className="grid gap-6 p-5 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <p className="text-sm font-semibold">Asistencias por día</p>
          <div className="mt-4 flex h-40 items-end gap-3" role="img" aria-label="Gráfica de asistencias de la semana, datos ficticios">
            {demoWeek.map((d) => (
              <div key={d.day} className="flex flex-1 flex-col items-center gap-2">
                <div className="w-full rounded-t-md bg-gradient-brand" style={{ height: `${(d.value / max) * 100}%` }} />
                <span className="text-[11px] text-muted-foreground">{d.day}</span>
              </div>
            ))}
          </div>
          <ul className="mt-6 space-y-2">
            {demoIncidents.map((i) => (
              <li key={i.text} className={cn("flex gap-2 rounded-lg p-2.5 text-xs", i.tone === "warning" ? "bg-warning-soft text-foreground" : "bg-secondary text-foreground")}>
                {i.tone === "warning" ? <AlertTriangle className="size-4 shrink-0 text-warning" /> : <Info className="size-4 shrink-0 text-primary" />}{i.text}
              </li>
            ))}
          </ul>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[440px] text-left text-sm">
            <caption className="mb-3 text-left text-sm font-semibold">Trabajadores · hoy</caption>
            <thead className="text-xs text-muted-foreground"><tr><th className="pb-2 font-medium">Trabajador</th><th className="pb-2 font-medium">Centro</th><th className="pb-2 font-medium">Entrada</th><th className="pb-2 font-medium">Estado</th></tr></thead>
            <tbody>
              {demoWorkers.map((w) => (
                <tr key={w.id} className="border-t">
                  <td className="py-2.5 font-medium">{w.name}</td>
                  <td className="py-2.5 text-muted-foreground">{w.site}</td>
                  <td className="py-2.5 tabular-nums">{w.inAt}</td>
                  <td className="py-2.5"><span className={cn("rounded-full px-2 py-0.5 text-xs font-semibold", statusStyle[w.status].cls)}>{statusStyle[w.status].label}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
