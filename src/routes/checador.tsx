import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Building2, Fingerprint, MapPinned, QrCode, CloudOff, History } from "lucide-react";
import photo from "@/assets/photo-residente-obra.jpg";
import { SitePage } from "@/components/site/SitePage";
import { ProductHero } from "@/components/site/ProductHero";
import { Container, CtaLink, Section, SectionTitle, StatusBadge, seo } from "@/components/site/primitives";
import { HowItWorks, EvidenceSection } from "@/components/sections/HomeSections";
import { checadorFeatures, checadorStatus } from "@/content/status";

export const Route = createFileRoute("/checador")({
  head: () => ({ ...seo("Checador Acerca — Asistencia y jornadas", "Conoce la propuesta de Checador Acerca: identidad laboral, múltiples centros y registro de jornadas. Producto en desarrollo."), links: [{ rel: "canonical", href: "/checador" }] }),
  component: ChecadorPage,
});

const capabilities = [
  { icon: Fingerprint, title: "Una identidad por trabajador", body: "Identidad, numeración e historial vinculados a las relaciones laborales de cada persona.", status: checadorFeatures.identidad },
  { icon: Building2, title: "Organización patronal", body: "Entidades patronales y relaciones laborales para ordenar quién trabaja para quién.", status: checadorFeatures.entidadesPatronales },
  { icon: QrCode, title: "Marcaje en el lugar de trabajo", body: "Registro previsto mediante QR, NFC o captura asistida desde una terminal del residente.", status: checadorFeatures.marcaje },
  { icon: MapPinned, title: "Centros y geocercas", body: "Obras, oficinas y sucursales, con ubicación configurable según cada operación.", status: checadorFeatures.geocercas },
  { icon: CloudOff, title: "Continuidad sin conexión", body: "Comprobantes locales pendientes de sincronización, separados de los registros confirmados.", status: checadorFeatures.offline },
  { icon: History, title: "Jornadas con historial", body: "Marcajes, ajustes y versiones de reportes para conservar la historia de cada jornada.", status: checadorFeatures.reportes },
];

function ChecadorPage() {
  return (
    <SitePage><main id="contenido">
      <ProductHero title="Checador Acerca" eyebrow="Asistencia donde ocurre el trabajo" image={photo} alt="Residente de obra consultando su teléfono en una construcción" lead="Una propuesta para organizar personas, centros de trabajo y jornadas. No alrededor de un reloj fijo, sino alrededor de cómo se mueve tu equipo.">
        <StatusBadge status={checadorStatus} />
        <CtaLink to="/checador/constructoras" variant="light">Ver para constructoras <ArrowRight className="size-4" /></CtaLink>
      </ProductHero>
      <Section labelledBy="diferencia-title"><Container>
        <SectionTitle id="diferencia-title" eyebrow="Más allá del reloj checador" title="Tu equipo se mueve. Su jornada continúa." lead="Un dispositivo fijo registra lo que pasa frente a él. Checador Acerca está pensado para relacionar cada registro con la persona, su centro y la historia completa de su jornada." />
        <div className="mt-12 grid gap-8 md:grid-cols-3" data-stagger>
          {[
            ["Personas", "Una identidad que acompaña al trabajador, incluso cuando cambia de centro."],
            ["Lugares", "Centros permanentes o temporales para una operación que no cabe en una oficina."],
            ["Evidencia", "Registros originales y ajustes documentados, sin borrar lo que ocurrió."],
          ].map(([title, body]) => <div key={title} className="border-t pt-6"><h3 className="font-display text-2xl font-semibold">{title}</h3><p className="mt-3 leading-relaxed text-muted-foreground">{body}</p></div>)}
        </div>
        <p className="mt-8 text-sm text-muted-foreground">Estas capacidades forman parte de la propuesta del producto; el marcaje y las jornadas aún no están disponibles comercialmente.</p>
      </Container></Section>
      <HowItWorks />
      <Section id="estado-producto" labelledBy="estado-title"><Container>
        <SectionTitle id="estado-title" eyebrow="Estado del producto" title="Una base en desarrollo. Un camino claro." lead="La base de identidad, autenticación de empleados, entidades patronales y relaciones laborales se ha implementado y validado localmente. Este sitio muestra una propuesta navegable, no un servicio comercial activo." />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3" data-stagger>
          {capabilities.map((item) => <article key={item.title} className="rounded-lg border bg-card p-6"><item.icon aria-hidden className="size-6 text-primary" /><h3 className="mt-5 font-display text-xl font-semibold">{item.title}</h3><p className="mb-5 mt-3 text-sm leading-relaxed text-muted-foreground">{item.body}</p><StatusBadge status={item.status} /></article>)}
        </div>
      </Container></Section>
      <EvidenceSection />
      <Section dark><Container>
        <SectionTitle dark eyebrow="El siguiente paso" title="Prepara tu operación para una nueva jornada." lead="Revisa el contexto de la reforma laboral y descubre cómo se plantea el control de asistencia en obras y cuadrillas." />
        <div className="mt-8 flex flex-wrap gap-4"><CtaLink to="/reforma-laboral" variant="light">Entender la reforma</CtaLink><CtaLink to="/checador/constructoras" variant="ghostDark">Explorar constructoras <ArrowRight className="size-4" /></CtaLink></div>
      </Container></Section>
    </main></SitePage>
  );
}