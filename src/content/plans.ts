/**
 * Plan cards are configuration placeholders. Prices and limits must come from Acerca's real
 * commercial catalog when integrated in Laravel; never hardcode approved values here.
 */
export type PlanCapability = { label: string; value: string };
export type Plan = {
  key: string;
  name: string;
  forWho: string;
  priceMonthly: string | null;
  priceYearly: string | null;
  cta: "cotizar" | "proximamente";
  highlight?: boolean;
  capabilities: PlanCapability[];
  advanced: PlanCapability[];
};

const pending = "Por definir";

const baseAdvanced = (support: string): PlanCapability[] => [
  { label: "Entidades patronales", value: pending },
  { label: "Modalidades de asistencia", value: "QR · NFC · Terminal (en preparación)" },
  { label: "Soporte", value: support },
  { label: "Ampliaciones", value: pending },
];

export const plans: Plan[] = [
  { key: "cuadrilla", name: "Cuadrilla", forWho: "Equipos pequeños en un solo frente de trabajo.", priceMonthly: null, priceYearly: null, cta: "proximamente",
    capabilities: [{ label: "Trabajadores activos", value: pending }, { label: "Centros de trabajo", value: pending }, { label: "Administradores", value: pending }],
    advanced: baseAdvanced(pending) },
  { key: "obra", name: "Obra", forWho: "Una obra con residente y personal rotativo.", priceMonthly: null, priceYearly: null, cta: "proximamente",
    capabilities: [{ label: "Trabajadores activos", value: pending }, { label: "Centros de trabajo", value: pending }, { label: "Administradores", value: pending }],
    advanced: baseAdvanced(pending) },
  { key: "constructora", name: "Constructora", forWho: "Varias obras simultáneas y traslados de personal.", priceMonthly: null, priceYearly: null, cta: "cotizar", highlight: true,
    capabilities: [{ label: "Trabajadores activos", value: pending }, { label: "Centros de trabajo", value: "Múltiples" }, { label: "Administradores", value: pending }],
    advanced: baseAdvanced(pending) },
  { key: "profesional", name: "Profesional", forWho: "Oficinas, comercios y restaurantes.", priceMonthly: null, priceYearly: null, cta: "proximamente",
    capabilities: [{ label: "Trabajadores activos", value: pending }, { label: "Centros de trabajo", value: pending }, { label: "Administradores", value: pending }],
    advanced: baseAdvanced(pending) },
  { key: "corporativo", name: "Corporativo", forWho: "Grupos con varias entidades patronales.", priceMonthly: null, priceYearly: null, cta: "cotizar",
    capabilities: [{ label: "Trabajadores activos", value: pending }, { label: "Centros de trabajo", value: "Múltiples" }, { label: "Administradores", value: pending }],
    advanced: baseAdvanced(pending) },
];

export const bundles = [
  { name: "Paquete restaurante", includes: ["Checador Acerca", "Menú digital", "Fidelización", "Reseñas NFC y QR", "Micrositio"], note: "Composición sujeta al catálogo comercial." },
  { name: "Paquete empresa", includes: ["Checador Acerca", "Micrositio", "Smart Links", "Fichas de producto"], note: "Composición sujeta al catálogo comercial." },
];
