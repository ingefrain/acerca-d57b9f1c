

export type AppPath = "/" | "/checador" | "/checador/constructoras" | "/reforma-laboral";
export type NavItem = { to: AppPath; label: string; description?: string };
export type NavGroup = { key: string; label: string; items: NavItem[]; feature?: NavItem };

export const navGroups: NavGroup[] = [
  {
    key: "checador",
    label: "Checador Acerca",
    feature: {
      to: "/checador",
      label: "Checador Acerca",
      description: "Asistencia y jornadas para equipos en varios centros de trabajo.",
    },
    items: [
      { to: "/checador/constructoras", label: "Constructoras", description: "Obras, cuadrillas y residentes" },
      { to: "/reforma-laboral", label: "Reforma laboral", description: "Registro electrónico de jornada" },
    ],
  },
];

export const directLinks: NavItem[] = [
  { to: "/checador/constructoras", label: "Constructoras" },
  { to: "/reforma-laboral", label: "Reforma laboral" },
];

/** Existing client portal; replace with the real Laravel route when integrating. */
export const clientAccessUrl = "https://acerca.mx";
