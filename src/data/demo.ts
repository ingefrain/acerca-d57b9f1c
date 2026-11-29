/** Fictitious demonstration data. Never present as real customer data or statistics. */
export const demoKpis = [
  { key: "empleados", label: "Empleados", value: 128 },
  { key: "asistencias", label: "Asistencias del día", value: 104 },
  { key: "incompletas", label: "Jornadas incompletas", value: 6, tone: "warning" as const },
  { key: "descansos", label: "Descansos abiertos", value: 9 },
  { key: "obras", label: "Obras activas", value: 5 },
  { key: "extra", label: "Posibles horas extra por clasificar", value: 14, tone: "warning" as const },
  { key: "offline", label: "Marcajes offline pendientes", value: 3, tone: "info" as const },
  { key: "reportes", label: "Reportes por confirmar", value: 11, tone: "info" as const },
];

export const demoWeek = [
  { day: "Lun", value: 96 }, { day: "Mar", value: 101 }, { day: "Mié", value: 99 },
  { day: "Jue", value: 108 }, { day: "Vie", value: 104 }, { day: "Sáb", value: 62 },
];

export type DemoWorkerStatus = "en-jornada" | "descanso" | "incompleta" | "offline" | "finalizada";
export const demoWorkers: { id: string; name: string; site: string; inAt: string; status: DemoWorkerStatus }[] = [
  { id: "024", name: "Empleado 024", site: "Obra Norte", inAt: "07:02", status: "en-jornada" },
  { id: "031", name: "Empleado 031", site: "Obra Norte → Bodega Sur", inAt: "07:10", status: "en-jornada" },
  { id: "047", name: "Empleado 047", site: "Torre Poniente", inAt: "06:58", status: "descanso" },
  { id: "052", name: "Empleado 052", site: "Fraccionamiento Lomas", inAt: "07:21", status: "offline" },
  { id: "063", name: "Empleado 063", site: "Torre Poniente", inAt: "07:05", status: "incompleta" },
  { id: "078", name: "Empleado 078", site: "Oficina central", inAt: "08:59", status: "finalizada" },
];

export const demoIncidents = [
  { tone: "warning" as const, text: "Empleado 063 no registró salida ayer · requiere ajuste con motivo" },
  { tone: "info" as const, text: "3 marcajes offline de Fraccionamiento Lomas esperan sincronización" },
  { tone: "warning" as const, text: "14 h posibles extraordinarias pendientes de clasificación" },
];

export const demoSites = ["Obra Norte", "Torre Poniente", "Fraccionamiento Lomas", "Bodega Sur", "Oficina central"];
