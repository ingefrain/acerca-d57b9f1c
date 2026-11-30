import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import photo from "@/assets/photo-cuadrilla-qr.jpg";
import { SitePage } from "@/components/site/SitePage";
import { ProductHero } from "@/components/site/ProductHero";
import { Container, CtaLink, DemoTag, Section, SectionTitle, StatusBadge, seo } from "@/components/site/primitives";
import { AnywhereSection, OfflineSection } from "@/components/sections/HomeSections";

export const Route = createFileRoute("/checador_/constructoras")({
  head: () => ({ ...seo("Checador para constructoras", "Control de asistencia propuesto para obras, cuadrillas y residentes: múltiples centros y registro sin conexión. Prototipo de Checador Acerca."), links: [{ rel: "canonical", href: "/checador/constructoras" }] }),
  component: ConstructorasPage,
});

function ConstructorasPage() {
  return (
    <SitePage><main id="contenido">
      <ProductHero title="Checador Acerca para constructoras" eyebrow="Obras · cuadrillas · residentes" image={photo} alt="Cuadrilla de trabajadores en el acceso de una obra con una placa QR" lead="La asistencia no debería depender de una libreta en la caseta. Una propuesta para seguir la jornada entre obras, cambios de centro y lugares donde la señal no llega.">
        <StatusBadge status="prototipo" /><CtaLink to="/checador" variant="light">Conocer Checador Acerca <ArrowRight className="size-4" /></CtaLink>
      </ProductHero>
      <Section labelledBy="obra-title"><Container>
        <SectionTitle id="obra-title" eyebrow="La operación en campo" title="Cada obra cambia. El control no debería perderse." lead="Residentes que administran cuadrillas, trabajadores que se trasladan y oficinas que necesitan conciliar la semana. El registro debe contar la misma historia para todos." />
        <ol className="mt-12 grid gap-8 md:grid-cols-3" data-stagger>
          {[
            ["Antes de la entrada", "Organizar la cuadrilla", "Vincular a las personas con su entidad patronal, relación laboral y centros de trabajo previstos."],
            ["Durante la jornada", "Registrar en campo", "Marcaje previsto con QR o NFC, o captura asistida desde la terminal portátil del residente."],
            ["Al revisar la semana", "Conciliar con evidencia", "Consultar jornadas, pendientes y ajustes documentados sin sustituir el registro original."],
          ].map(([time, title, body], i) => <li key={title} className="border-t pt-6"><p className="font-mono text-xs text-primary">0{i + 1} · {time}</p><h3 className="mt-4 font-display text-2xl font-semibold">{title}</h3><p className="mt-3 leading-relaxed text-muted-foreground">{body}</p></li>)}
        </ol>
        <div className="mt-8 flex flex-wrap items-center gap-3"><StatusBadge status="proximamente" /><p className="text-sm text-muted-foreground">Flujo previsto; no disponible comercialmente.</p></div>
      </Container></Section>
      <AnywhereSection />
      <Section className="bg-surface" labelledBy="traslado-title"><Container className="grid gap-12 lg:grid-cols-2">
        <SectionTitle id="traslado-title" eyebrow="Un traslado no es una salida" title="Cambia de obra, no de jornada." lead="En el flujo propuesto, el cambio de centro se registra como un evento distinto. No cierra automáticamente la jornada ni crea una nueva entrada." />
        <div><DemoTag /><ol className="mt-6 divide-y border-y">
          {[["07:10", "Entrada", "Obra Norte"], ["12:40", "Cambio de centro", "Bodega Sur · jornada abierta"], ["17:30", "Salida", "Bodega Sur"]].map(([time, title, place]) => <li key={time} className="grid grid-cols-[4rem_1fr] gap-4 py-5"><span className="font-mono text-primary">{time}</span><div><p className="font-semibold">{title}</p><p className="text-sm text-muted-foreground">{place}</p></div></li>)}
        </ol><p className="mt-4 text-xs text-muted-foreground">Ejemplo ficticio de la funcionalidad prevista.</p></div>
      </Container></Section>
      <OfflineSection />
      <Section labelledBy="preparar-title"><Container>
        <SectionTitle id="preparar-title" eyebrow="Preparación de cada obra" title="La tecnología empieza con una operación ordenada." />
        <ul className="mt-10 grid gap-x-10 gap-y-5 md:grid-cols-2">
          {["Definir los centros permanentes y temporales.", "Identificar a los residentes y responsables del registro.", "Actualizar las relaciones laborales de cada cuadrilla.", "Preparar dispositivos y autorizar el uso offline antes de perder la conexión."].map((text) => <li key={text} className="border-t pt-5 text-lg">{text}</li>)}
        </ul>
        <div className="mt-10 flex flex-wrap gap-4"><CtaLink to="/reforma-laboral">Revisar la reforma laboral <ArrowRight className="size-4" /></CtaLink><CtaLink to="/checador" variant="secondary">Ver el estado del producto</CtaLink></div>
      </Container></Section>
    </main></SitePage>
  );
}