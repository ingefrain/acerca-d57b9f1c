import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, BookOpen, ExternalLink } from "lucide-react";
import photo from "@/assets/photo-oficina-comercio.jpg";
import { SitePage } from "@/components/site/SitePage";
import { ProductHero } from "@/components/site/ProductHero";
import { ReformaTimeline } from "@/components/site/ReformaTimeline";
import { Container, CtaLink, Section, SectionTitle, StatusBadge, seo, buttonStyles } from "@/components/site/primitives";
import { reforma } from "@/content/reforma";

export const Route = createFileRoute("/reforma-laboral")({
  head: () => ({ ...seo("Reforma laboral — Jornada y registro electrónico", "Guía divulgativa sobre la transición de 48 a 40 horas y el registro electrónico de jornadas. Consulta el decreto oficial y las disposiciones vigentes."), links: [{ rel: "canonical", href: "/reforma-laboral" }] }),
  component: ReformaPage,
});

const questions = [
  { title: "¿La semana de 40 horas aplica de inmediato?", body: "No según el calendario de transición aquí mostrado: la jornada ordinaria máxima semanal pasa de 48 horas en 2026 a 40 horas en 2030. Consulta el decreto para conocer el alcance y las condiciones aplicables." },
  { title: "¿Qué fecha se indica para las disposiciones de la STPS?", body: reforma.stpsNote },
  { title: "¿Checador Acerca garantiza el cumplimiento?", body: "No. Es un producto en desarrollo y no está certificado, autorizado ni avalado por la STPS. El uso de una herramienta no sustituye la revisión de las obligaciones aplicables a cada empresa." },
  { title: "¿Ya se puede contratar el registro de jornadas?", body: "El marcaje, las jornadas, el modo offline y los reportes laborales definitivos forman parte del roadmap. Las pantallas de este sitio son prototipos con datos ficticios." },
];

function ReformaPage() {
  return (
    <SitePage><main id="contenido">
      <ProductHero title="Reforma laboral y registro de jornadas" eyebrow="México · Información divulgativa" image={photo} alt="Entorno de oficina y comercio para equipos de trabajo" lead="La jornada laboral está cambiando. Conoce el calendario de transición y el contexto del registro electrónico antes de decidir cómo preparar tu empresa.">
        <a href={reforma.dofUrl} target="_blank" rel="noopener noreferrer" className={buttonStyles({ variant: "light" })}>Consultar decreto oficial <ExternalLink aria-hidden className="size-4" /></a>
        <span className="text-sm text-navy-foreground/80">Contenido actualizado: {reforma.lastUpdated}</span>
      </ProductHero>
      <Section labelledBy="cambio-title"><Container className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
        <SectionTitle id="cambio-title" eyebrow="Qué cambia" title="Menos horas. Mayor claridad sobre la jornada." lead={reforma.summary} />
        <dl className="divide-y border-y">
          <div className="py-6"><dt className="text-sm text-muted-foreground">Publicación del decreto</dt><dd className="mt-2 font-display text-2xl font-semibold">{reforma.publishedOn}</dd></div>
          <div className="py-6"><dt className="text-sm text-muted-foreground">Entrada en vigor prevista de disposiciones generales STPS</dt><dd className="mt-2 font-display text-2xl font-semibold">{reforma.stpsEffectiveDate}</dd><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{reforma.stpsNote}</p></div>
        </dl>
      </Container></Section>
      <Section dark labelledBy="calendario-title"><Container>
        <SectionTitle dark id="calendario-title" eyebrow="Calendario de transición" title="De 48 a 40 horas, por etapas." lead="La reducción de la jornada ordinaria máxima semanal sigue un calendario gradual. El registro del inicio y finalización de la jornada debe revisarse junto con la normativa aplicable." />
        <div className="mt-14 max-w-4xl"><ReformaTimeline dark /></div>
      </Container></Section>
      <Section labelledBy="empresa-title"><Container>
        <SectionTitle id="empresa-title" eyebrow="Preparar a tu empresa" title="Primero, conoce cómo se trabaja hoy." lead="Antes de elegir una herramienta, ordena la información de tu operación y revisa las obligaciones con asesoría especializada." />
        <ol className="mt-12 grid gap-8 md:grid-cols-3" data-stagger>
          {[["Mapear jornadas", "Identifica horarios, descansos, centros de trabajo y responsables de cada equipo."], ["Revisar registros", "Detecta entradas o salidas faltantes, discrepancias y cómo documentas las correcciones."], ["Consultar la normativa", "Revisa el decreto y las disposiciones vigentes de la STPS, incluyendo su alcance y excepciones."]].map(([title, body], i) => <li key={title} className="border-t pt-6"><span className="font-mono text-primary">0{i + 1}</span><h3 className="mt-4 font-display text-2xl font-semibold">{title}</h3><p className="mt-3 leading-relaxed text-muted-foreground">{body}</p></li>)}
        </ol>
      </Container></Section>
      <Section className="bg-surface" labelledBy="preguntas-title"><Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionTitle id="preguntas-title" eyebrow="Dudas frecuentes" title="Fechas, alcance y límites." />
        <div className="divide-y border-y">{questions.map((q) => <details key={q.title} className="group py-5"><summary className="cursor-pointer text-lg font-semibold">{q.title}</summary><p className="mt-4 text-sm leading-relaxed text-muted-foreground">{q.body}</p></details>)}</div>
      </Container></Section>
      <Section labelledBy="fuentes-title"><Container>
        <SectionTitle id="fuentes-title" eyebrow="Fuentes y límites" title="Consulta siempre el texto oficial." />
        <a href={reforma.dofUrl} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-3 text-primary underline underline-offset-4"><BookOpen aria-hidden className="size-5 shrink-0" />{reforma.dofLabel}<ExternalLink aria-hidden className="size-4 shrink-0" /></a>
        <p className="mt-6 max-w-4xl text-sm leading-relaxed text-muted-foreground">{reforma.disclaimer}</p>
        <div className="mt-12 border-t pt-8"><StatusBadge status="en-desarrollo" /><h3 className="mt-4 font-display text-2xl font-semibold">¿Cómo se plantea Checador Acerca?</h3><p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">Registro de jornadas, pendientes visibles e historial de ajustes: capacidades previstas para ayudar a ordenar la operación, no una garantía legal.</p><CtaLink to="/checador" className="mt-6">Conocer el producto <ArrowRight className="size-4" /></CtaLink></div>
      </Container></Section>
    </main></SitePage>
  );
}