

export type AppPath = string;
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
      { to: "/reforma-laboral", label: "Reforma laboral", description: "Registro electrónico de jornada" },
      { to: "/demostraciones", label: "Demostraciones", description: "Simula un día de trabajo" },
      { to: "/planes", label: "Planes", description: "Modalidades en preparación" },
    ],
  },
  {
    key: "soluciones",
    label: "Soluciones",
    items: [
      { to: "/soluciones/micrositios", label: "Micrositios", description: "Tu negocio en una página" },
      { to: "/soluciones/fichas-de-producto", label: "Fichas de producto", description: "Catálogo compartible" },
      { to: "/soluciones/resenas-nfc-qr", label: "Reseñas NFC y QR", description: "Opiniones en un toque" },
      { to: "/soluciones/smart-links", label: "Smart Links", description: "Un enlace, todos tus canales" },
      { to: "/soluciones/agenda", label: "Agenda", description: "Citas y reservas" },
      { to: "/soluciones/menu-digital", label: "Menú digital", description: "Carta siempre actualizada" },
      { to: "/soluciones/fidelizacion", label: "Fidelización", description: "Que tus clientes regresen" },
    ],
    feature: { to: "/soluciones", label: "Ver todo el ecosistema", description: "Una plataforma modular." },
  },
  {
    key: "sectores",
    label: "Sectores",
    items: [
      { to: "/checador/constructoras", label: "Constructoras", description: "Obras, cuadrillas y residentes" },
      { to: "/checador/restaurantes", label: "Restaurantes", description: "Turnos, menú y clientes" },
      { to: "/checador/oficinas-comercios", label: "Oficinas y comercios", description: "Horarios y descansos" },
    ],
  },
  {
    key: "recursos",
    label: "Recursos",
    items: [
      { to: "/reforma-laboral", label: "Guía de la reforma", description: "Cronología y fuentes oficiales" },
      { to: "/preguntas-frecuentes", label: "Preguntas frecuentes" },
      { to: "/nosotros", label: "Nosotros" },
      { to: "/contacto", label: "Contacto" },
    ],
  },
];

export const directLinks: NavItem[] = [{ to: "/planes", label: "Planes" }];

/** Existing client portal; replace with the real Laravel route when integrating. */
export const clientAccessUrl = "https://acerca.mx";
