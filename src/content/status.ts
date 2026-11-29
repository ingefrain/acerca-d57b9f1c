/**
 * Single source of truth for product availability labels.
 * Change a status here to remove "Próximamente"/"Prototipo" tags site-wide once a feature is released.
 */
export type Availability = "disponible" | "en-desarrollo" | "proximamente" | "prototipo";

export const availabilityLabel: Record<Availability, string> = {
  disponible: "Disponible",
  "en-desarrollo": "En desarrollo",
  proximamente: "Próximamente",
  prototipo: "Prototipo",
};

export const checadorFeatures = {
  identidad: "en-desarrollo",
  autenticacionEmpleados: "en-desarrollo",
  entidadesPatronales: "en-desarrollo",
  relacionesLaborales: "en-desarrollo",
  marcaje: "proximamente",
  geocercas: "proximamente",
  qrDinamico: "proximamente",
  jornadas: "proximamente",
  webPush: "proximamente",
  offline: "proximamente",
  reportes: "proximamente",
} satisfies Record<string, Availability>;

/** Overall status of Checador Acerca as a commercial product. */
export const checadorStatus: Availability = "en-desarrollo";
