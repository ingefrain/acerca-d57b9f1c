import type { ReactNode } from "react";
import { CheckCircle2, CloudOff, Clock3, MapPin, QrCode, Nfc, RefreshCw, ServerCheck, Smartphone, Wifi, HardDrive } from "lucide-react";
import { cn } from "@/lib/utils";
import { DemoTag } from "./primitives";

export function PhoneFrame({ children, className, label = true }: { children: ReactNode; className?: string; label?: boolean }) {
  return (
    <div className={cn("relative w-[260px] rounded-[2.6rem] bg-navy p-2.5 shadow-lift", className)}>
      <div className="absolute left-1/2 top-4 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-navy" aria-hidden />
      <div className="relative flex min-h-[500px] flex-col overflow-hidden rounded-[2.1rem] bg-background px-4 pb-5 pt-12 text-foreground">
        {label && <DemoTag className="mb-3 self-start">Pantalla de demostración</DemoTag>}
        {children}
      </div>
    </div>
  );
}

export type PunchState = "registered" | "local" | "pending" | "syncing" | "confirmed" | "offline";

export function PunchCard({ state = "registered", compact, className }: { state?: PunchState; compact?: boolean; className?: string }) {
  const meta: Record<PunchState, { label: string; tone: string; icon: ReactNode }> = {
    registered: { label: "Registro confirmado", tone: "bg-success-soft text-success", icon: <CheckCircle2 className="size-4" /> },
    confirmed: { label: "Recibido por el servidor", tone: "bg-success-soft text-success", icon: <ServerCheck className="size-4" /> },
    offline: { label: "Sin conexión", tone: "bg-muted text-muted-foreground", icon: <CloudOff className="size-4" /> },
    local: { label: "Comprobante local", tone: "bg-warning-soft text-warning", icon: <HardDrive className="size-4" /> },
    pending: { label: "Pendiente de sincronizar", tone: "bg-warning-soft text-warning", icon: <Clock3 className="size-4" /> },
    syncing: { label: "Sincronizando…", tone: "bg-secondary text-secondary-foreground", icon: <RefreshCw className="size-4 animate-spin" /> },
  };
  const m = meta[state];
  return (
    <div className={cn("rounded-2xl border bg-card p-4 shadow-soft", className)}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Entrada</span>
        <span className={cn("inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold", m.tone)}>{m.icon}{m.label}</span>
      </div>
      <p className="mt-3 font-display text-4xl font-semibold tabular-nums">07:02 <span className="text-base font-medium text-muted-foreground">h</span></p>
      {!compact && (
        <dl className="mt-3 grid grid-cols-2 gap-2 text-xs">
          <div><dt className="text-muted-foreground">Trabajador</dt><dd className="font-medium">Empleado 024</dd></div>
          <div><dt className="text-muted-foreground">Centro</dt><dd className="inline-flex items-center gap-1 font-medium"><MapPin className="size-3" />Obra Norte</dd></div>
        </dl>
      )}
    </div>
  );
}

export function QrPlate({ className }: { className?: string }) {
  return (
    <div className={cn("relative w-48 rounded-2xl border border-navy-foreground/20 bg-card/95 p-4 text-foreground shadow-lift", className)}>
      <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-muted-foreground"><span>Placa de asistencia</span><Nfc className="size-4 text-primary" /></div>
      <div className="mt-3 grid aspect-square grid-cols-7 gap-0.5 rounded-lg bg-background p-2" aria-hidden>
        {Array.from({ length: 49 }, (_, i) => (
          <span key={i} className={cn("rounded-[2px]", (i * 7 + (i % 5) * 3) % 3 === 0 || [0, 1, 7, 8, 5, 6, 12, 13, 35, 36, 42, 43].includes(i) ? "bg-navy" : "bg-transparent")} />
        ))}
      </div>
      <p className="mt-3 text-sm font-semibold">Obra Norte · Acceso 1</p>
      <p className="text-xs text-muted-foreground">QR + NFC · demostración</p>
    </div>
  );
}

export function MiniDashboard({ highlight, className }: { highlight?: boolean; className?: string }) {
  return (
    <div className={cn("w-full max-w-md rounded-2xl border bg-card p-4 text-foreground shadow-soft", className)}>
      <div className="flex items-center justify-between"><p className="text-sm font-semibold">Asistencias · hoy</p><DemoTag /></div>
      <table className="mt-3 w-full text-left text-xs">
        <thead className="text-muted-foreground"><tr><th className="py-1.5 font-medium">Trabajador</th><th className="font-medium">Centro</th><th className="font-medium">Entrada</th></tr></thead>
        <tbody>
          <tr className={cn("border-t transition-colors duration-(--dur-base)", highlight && "bg-secondary")}><td className="py-2 font-medium">Empleado 024</td><td>Obra Norte</td><td className="tabular-nums">07:02</td></tr>
          <tr className="border-t"><td className="py-2">Empleado 031</td><td>Obra Norte</td><td className="tabular-nums">07:10</td></tr>
          <tr className="border-t"><td className="py-2">Empleado 047</td><td>Torre Poniente</td><td className="tabular-nums">06:58</td></tr>
        </tbody>
      </table>
    </div>
  );
}

export function ConnectivityBar({ online }: { online: boolean }) {
  return (
    <div className={cn("flex items-center justify-between rounded-xl px-3 py-2 text-xs font-medium", online ? "bg-success-soft text-success" : "bg-muted text-muted-foreground")}>
      <span className="inline-flex items-center gap-1.5">{online ? <Wifi className="size-3.5" /> : <CloudOff className="size-3.5" />}{online ? "Conectado" : "Sin conexión"}</span>
      <Smartphone className="size-3.5" />
    </div>
  );
}

export { QrCode };
