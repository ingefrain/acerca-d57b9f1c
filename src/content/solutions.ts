import photoRestaurante from "@/assets/photo-restaurante.jpg";
import photoOficina from "@/assets/photo-oficina-comercio.jpg";
import photoBarberia from "@/assets/photo-barberia.jpg";
import photoProductos from "@/assets/photo-productos-fisicos.jpg";
import type { AppPath } from "./navigation";

export type Layer = "adquisicion" | "conversion" | "retencion" | "operacion";

export const layers: { key: Layer; title: string; tagline: string }[] = [
  { key: "adquisicion", title: "Adquisición", tagline: "Ayuda a que te encuentren." },
  { key: "conversion", title: "Conversión", tagline: "Ayuda a que el cliente realice una acción." },
  { key: "retencion", title: "Retención", tagline: "Ayuda a que regrese." },
  { key: "operacion", title: "Operación", tagline: "Ayuda a organizar y controlar tu negocio." },
];

export type Solution = {
  slug: string;
  to: `/soluciones/${string}`;
  name: string;
  layer: Layer;
  short: string;
  headline: string;
  lead: string;
  image: string;
  benefits: { title: string; body: string }[];
  steps: string[];
  pairsWith: string[];
};

export const solutions: Solution[] = [
  {
    slug: "micrositios", to: "/soluciones/micrositios", name: "Micrositios", layer: "adquisicion",
    short: "Una página propia, rápida y fácil de compartir.",
    headline: "Tu negocio, en una dirección que cabe en un mensaje.",
    lead: "Publica horarios, ubicación, servicios y formas de contacto en un sitio ligero que tus clientes abren desde cualquier teléfono.",
    image: photoOficina,
    benefits: [
      { title: "Listo para compartir", body: "Un enlace corto para redes, tarjetas y códigos QR." },
      { title: "Siempre al día", body: "Actualiza horarios o avisos sin depender de terceros." },
      { title: "Conectado", body: "Integra agenda, menú, reseñas o Smart Links dentro del mismo espacio." },
    ],
    steps: ["Elige una estructura", "Agrega tu información", "Comparte tu enlace"],
    pairsWith: ["Smart Links", "Reseñas NFC y QR", "Agenda"],
  },
  {
    slug: "fichas-de-producto", to: "/soluciones/fichas-de-producto", name: "Fichas de producto", layer: "adquisicion",
    short: "Catálogo claro de lo que vendes.",
    headline: "Cada producto merece una ficha que se explique sola.",
    lead: "Fotografías, descripciones y variantes organizadas para que tu cliente entienda qué ofreces antes de preguntar.",
    image: photoProductos,
    benefits: [
      { title: "Consultables por QR", body: "Vincula una ficha a un anaquel, vitrina o empaque." },
      { title: "Información ordenada", body: "Variantes, características y preguntas comunes en un solo lugar." },
      { title: "Fácil de mantener", body: "Edita una vez y se actualiza en todos los puntos donde aparece." },
    ],
    steps: ["Crea tu catálogo", "Agrupa por categorías", "Vincula a QR o micrositio"],
    pairsWith: ["Micrositios", "Smart Links"],
  },
  {
    slug: "resenas-nfc-qr", to: "/soluciones/resenas-nfc-qr", name: "Reseñas NFC y QR", layer: "adquisicion",
    short: "Facilita que tus clientes opinen.",
    headline: "La mejor reseña es la que se deja al momento.",
    lead: "Tarjetas y placas que llevan a tus clientes a dejar su opinión con un toque NFC o un escaneo QR, justo después de la experiencia.",
    image: photoRestaurante,
    benefits: [
      { title: "Un toque, una opinión", body: "Menos pasos entre la experiencia y la reseña." },
      { title: "En el punto correcto", body: "Mesas, mostradores, cajas o entregas a domicilio." },
      { title: "Producto físico opcional", body: "Los códigos digitales y las tarjetas físicas se contratan por separado." },
    ],
    steps: ["Configura tu destino de reseñas", "Coloca tarjetas o placas", "Invita a opinar"],
    pairsWith: ["Fidelización", "Micrositios"],
  },
  {
    slug: "smart-links", to: "/soluciones/smart-links", name: "Smart Links", layer: "adquisicion",
    short: "Un enlace que reúne todos tus canales.",
    headline: "Un solo enlace. Todos los caminos hacia tu negocio.",
    lead: "Reúne redes, mapas, menú, agenda y contacto en un enlace que puedes colocar en tu biografía, empaque o tarjeta.",
    image: photoBarberia,
    benefits: [
      { title: "Orden en tus canales", body: "Tu cliente elige cómo contactarte sin buscar." },
      { title: "Editable", body: "Cambia destinos sin reimprimir códigos." },
      { title: "Coherente", body: "Misma identidad visual que tu micrositio." },
    ],
    steps: ["Agrega tus destinos", "Personaliza el diseño", "Comparte o imprime"],
    pairsWith: ["Micrositios", "Fichas de producto"],
  },
  {
    slug: "agenda", to: "/soluciones/agenda", name: "Agenda", layer: "conversion",
    short: "Reservas y citas sin llamadas de ida y vuelta.",
    headline: "Que tu agenda trabaje aunque estés atendiendo.",
    lead: "Muestra tu disponibilidad y permite que tus clientes reserven en línea. Ideal para barberías, consultorios y servicios profesionales.",
    image: photoBarberia,
    benefits: [
      { title: "Disponibilidad visible", body: "Horarios por profesional o por servicio." },
      { title: "Menos huecos", body: "Confirmaciones y cambios ordenados." },
      { title: "Junto a tu equipo", body: "Se complementa con la asistencia de tu personal en Checador Acerca." },
    ],
    steps: ["Define servicios y horarios", "Comparte tu enlace de reservas", "Atiende con tu agenda ordenada"],
    pairsWith: ["Fidelización", "Micrositios", "Checador Acerca"],
  },
  {
    slug: "menu-digital", to: "/soluciones/menu-digital", name: "Menú digital", layer: "conversion",
    short: "Tu carta, siempre actualizada.",
    headline: "Una carta que cambia cuando cambia tu cocina.",
    lead: "Publica platillos, precios y disponibilidad en un menú que tus comensales consultan desde la mesa. No sustituye tu punto de venta.",
    image: photoRestaurante,
    benefits: [
      { title: "Actualización inmediata", body: "Agota un platillo o cambia un precio en segundos." },
      { title: "Displays para mesa", body: "Producto físico opcional para que el QR siempre esté a la vista." },
      { title: "Convive con tu POS", body: "Tu punto de venta actual sigue operando igual." },
    ],
    steps: ["Carga tus categorías", "Agrega fotos y precios", "Coloca el QR en tus mesas"],
    pairsWith: ["Fidelización", "Reseñas NFC y QR", "Checador Acerca"],
  },
  {
    slug: "fidelizacion", to: "/soluciones/fidelizacion", name: "Fidelización", layer: "retencion",
    short: "Programas para que tus clientes regresen.",
    headline: "La segunda visita es donde empieza la relación.",
    lead: "Crea programas de recompensas sencillos para que tus clientes regresen y tú conozcas mejor sus hábitos.",
    image: photoOficina,
    benefits: [
      { title: "Reglas sencillas", body: "Visitas, consumos o sellos digitales." },
      { title: "Tarjeta física o digital", body: "Elige el soporte que mejor funcione para tu negocio." },
      { title: "Conectado con tu menú y agenda", body: "Premia acciones concretas." },
    ],
    steps: ["Define tu recompensa", "Invita a tus clientes", "Premia su regreso"],
    pairsWith: ["Menú digital", "Agenda", "Reseñas NFC y QR"],
  },
];

export const checadorLayerItem = { name: "Checador Acerca", to: "/checador" as AppPath, short: "Asistencia, jornadas y centros de trabajo." };

export function getSolution(slug: string): Solution {
  const s = solutions.find((x) => x.slug === slug);
  if (!s) throw new Error(`Unknown solution ${slug}`);
  return s;
}
