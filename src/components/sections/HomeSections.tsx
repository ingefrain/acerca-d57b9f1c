import { ArrowRight, BookOpen, CloudOff, FileSpreadsheet, HelpCircle, LogOut, MapPinned, Scale, Signal } from "lucide-react";
import { Link } from "@tanstack/react-router";
import photoCuadrilla from "@/assets/photo-cuadrilla-qr.jpg";
import photoRemota from "@/assets/photo-obra-remota.jpg";
import photoResidente from "@/assets/photo-residente-obra.jpg";
import { Container, CtaLink, DemoTag, Section, SectionTitle, StatusBadge } from "@/components/site/primitives";
import { ReformaTimeline } from "@/components/site/ReformaTimeline";
import { StickyStory, type StoryStep } from "@/components/site/StickyStory";
import { ConnectivityBar, MiniDashboard, PhoneFrame, PunchCard, QrPlate, type PunchState } from "@/components/site/mocks";
import { DashboardMock } from "@/components/site/DashboardMock";
import { reforma } from "@/content/reforma";
import { checadorFeatures } from "@/content/status";
import { demoSites } from "@/data/demo";

export function ReformaSection() {
  return (
    <Section dark labelledBy="reforma-title" className="overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-ambient opacity-60" aria-hidden />
      <Container className="relative grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:items-end">
        <div>
          <SectionTitle dark id="reforma-title" eyebrow="Reforma laboral 2027" title="La jornada laboral está cambiando. Prepara tu empresa." />
          <div data-reveal className="mt-6 space-y-4 text-navy-foreground/75">
            <p>{reforma.summary} Es un buen momento para dejar las libretas y ordenar cómo trabaja tu equipo.</p>
            <p className="text-sm">{reforma.stpsNote}</p>
          </div>
          <div data-reveal className="mt-8 flex flex-wrap gap-3">
            <CtaLink to="/reforma-laboral" variant="light">Entender la reforma</CtaLink>
            <a href={reforma.dofUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-medium text-navy-foreground underline-offset-4 hover:underline">
              <BookOpen className="size-4" /> Consultar decreto oficial (DOF)
            </a>
          </div>
        </div>
        <div data-reveal><ReformaTimeline dark /></div>
      </Container>
    </Section>
  );
}

const problems = [
  { icon: BookOpen, scene: "06:55 · Caseta de obra", text: "La lista de asistencia vive en una libreta que se moja, se pierde o se llena a destiempo." },
  { icon: FileSpreadsheet, scene: "Viernes · Oficina", text: "Tres hojas de cálculo distintas para tres obras, y ninguna coincide." },
  { icon: LogOut, scene: "18:30 · Salida", text: "Alguien se va sin registrar su salida y la jornada queda abierta." },
  { icon: HelpCircle, scene: "Cierre de semana", text: "Es difícil saber cuántas horas se trabajaron realmente." },
  { icon: MapPinned, scene: "Mediodía", text: "El personal se reparte entre obras y nadie sabe dónde quedó cada quien." },
  { icon: Signal, scene: "Km 14 · Sin señal", text: "En la obra no hay Internet y el registro se pospone." },
  { icon: Scale, scene: "Una discrepancia", text: "Cuando hay desacuerdo, no existe evidencia clara de lo que pasó." },
];

export function ProblemSection() {
  return (
    <Section labelledBy="problema-title">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionTitle id="problema-title" eyebrow="El día a día" title={<>Así se lleva la asistencia <span className="text-muted-foreground">en muchas empresas hoy.</span></>} lead="No es descuido. Es que las herramientas tradicionales no fueron pensadas para equipos que se mueven." />
            <div data-mask className="mt-10 overflow-hidden rounded-3xl">
              <img src={photoCuadrilla} alt="Cuadrilla llegando a la obra al amanecer; un trabajador escanea una placa QR" loading="lazy" width={1280} height={960} className="aspect-[4/3] w-full object-cover" />
            </div>
          </div>
          <ol data-stagger className="divide-y border-y">
            {problems.map((p) => (
              <li key={p.scene} className="grid grid-cols-[auto_minmax(0,1fr)] gap-5 py-7">
                <span className="flex size-11 items-center justify-center rounded-full bg-surface text-primary"><p.icon className="size-5" aria-hidden /></span>
                <div className="min-w-0">
                  <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{p.scene}</p>
                  <p className="mt-1 font-display text-xl font-medium md:text-2xl">{p.text}</p>
                </div>
              </li>
            ))}
            <li className="py-7">
              <p className="font-display text-xl font-semibold text-primary md:text-2xl">Checador Acerca propone otra forma: el registro ocurre donde ocurre el trabajo.</p>
            </li>
          </ol>
        </div>
      </Container>
    </Section>
  );
}

export const howSteps: StoryStep[] = [
  { kicker: "Organiza", title: "La empresa registra a sus trabajadores y centros.", body: "Da de alta obras, sucursales u oficinas, y vincula a cada trabajador con su entidad patronal y relación laboral.",
    visual: <div className="flex flex-col gap-3">{demoSites.slice(0, 4).map((s, i) => <div key={s} className="flex w-72 items-center justify-between rounded-xl border bg-card px-4 py-3 text-sm shadow-soft"><span className="font-medium">{s}</span><span className="text-xs text-muted-foreground">{[23, 18, 12, 6][i]} trabajadores</span></div>)}<DemoTag className="self-start" /></div> },
  { kicker: "Identifica", title: "Cada trabajador se identifica y vincula su navegador.", body: "Sin instalar aplicaciones. Su teléfono queda asociado de forma segura a su identidad.",
    visual: <PhoneFrame><p className="text-xs text-muted-foreground">Hola,</p><p className="font-display text-2xl font-semibold">Empleado 024</p><div className="mt-6 rounded-2xl bg-success-soft p-4 text-sm text-success">Navegador vinculado correctamente</div><p className="mt-4 text-xs text-muted-foreground">Constructora Demo · Obra Norte</p></PhoneFrame> },
  { kicker: "Registra", title: "Marca su asistencia con NFC, QR o terminal.", body: "Acerca su teléfono a la placa del centro de trabajo, o el residente lo registra en una terminal portátil.",
    visual: <div className="relative flex flex-col items-center gap-4 sm:flex-row"><QrPlate /><ArrowRight className="size-6 rotate-90 text-primary sm:rotate-0" aria-hidden /><PhoneFrame className="w-[220px]"><PunchCard state="registered" /></PhoneFrame></div> },
  { kicker: "Revisa", title: "Empresa y trabajador consultan sus jornadas.", body: "Cada parte ve la misma información, con sus ajustes y su historial.",
    visual: <MiniDashboard highlight /> },
];

export function HowItWorks() {
  return (
    <Section id="como-funciona" labelledBy="como-title" className="bg-surface">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionTitle id="como-title" eyebrow="Cómo funciona" title="De la placa al teléfono. Del teléfono al panel." />
          <StatusBadge status={checadorFeatures.marcaje} />
        </div>
        <div className="mt-12"><StickyStory steps={howSteps} /></div>
      </Container>
    </Section>
  );
}

const anywhere = [
  "Centros de trabajo permanentes y temporales",
  "Varias obras simultáneas",
  "Trabajadores que cambian de obra durante el día",
  "Placas QR y NFC reutilizables",
  "Geolocalización configurable",
  "Terminal portátil del residente",
  "Incorporación de trabajadores sin correo electrónico",
  "Captura asistida",
  "Registro offline y sincronización posterior",
];

export function AnywhereSection() {
  return (
    <Section labelledBy="anywhere-title" className="overflow-hidden">
      <Container>
        <SectionTitle id="anywhere-title" eyebrow="Diseñado para trabajar en cualquier lugar" title="De una obra a otra. Sin perder el control." lead="Un trabajador puede iniciar su jornada en Obra Norte y trasladarse a Bodega Sur al mediodía. El cambio de centro queda registrado sin cerrar automáticamente su jornada." />
        <div className="mt-14 grid gap-5 md:grid-cols-12 md:grid-rows-[240px_240px]">
          <div data-mask className="relative overflow-hidden rounded-3xl md:col-span-7 md:row-span-2">
            <img data-parallax="0.1" src={photoRemota} alt="Trabajador en una obra rural de montaña consultando su teléfono" loading="lazy" width={1280} height={960} className="h-full min-h-72 w-full scale-110 object-cover" />
            <div className="absolute bottom-4 left-4 rounded-xl bg-card/95 px-3 py-2 text-xs shadow-soft"><p className="font-semibold">Fraccionamiento Lomas</p><p className="text-muted-foreground">Centro temporal · conectividad limitada</p></div>
          </div>
          <div data-mask className="relative overflow-hidden rounded-3xl md:col-span-5">
            <img src={photoResidente} alt="Residente de obra revisando su teléfono" loading="lazy" width={1600} height={1072} className="h-full min-h-56 w-full object-cover" />
            <div className="absolute bottom-4 left-4 rounded-xl bg-card/95 px-3 py-2 text-xs shadow-soft"><p className="font-semibold">Obra Norte</p><p className="text-muted-foreground">Terminal del residente</p></div>
          </div>
          <div data-reveal className="flex flex-col justify-between rounded-3xl bg-navy p-6 text-navy-foreground md:col-span-5">
            <div className="flex items-center justify-between"><p className="text-sm font-semibold">Recorrido de Empleado 031</p><DemoTag /></div>
            <ol className="mt-4 space-y-3 text-sm">
              <li className="flex justify-between"><span>07:10 · Entrada</span><span className="text-navy-foreground/60">Obra Norte</span></li>
              <li className="flex justify-between"><span>12:40 · Cambio de centro</span><span className="text-navy-foreground/60">→ Bodega Sur</span></li>
              <li className="flex justify-between"><span>Jornada</span><span className="text-success">Continúa abierta</span></li>
            </ol>
          </div>
        </div>
        <div className="mt-14 flex flex-wrap items-center gap-3"><StatusBadge status="proximamente" /><span className="text-sm text-muted-foreground">Capacidades previstas en el roadmap</span></div>
        <ul data-stagger className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
          {anywhere.map((a) => <li key={a} className="flex items-start gap-3 border-t pt-4 font-medium"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-gradient-brand" />{a}</li>)}
        </ul>
      </Container>
    </Section>
  );
}

function OfflinePhone({ state, online }: { state: PunchState; online: boolean }) {
  return (
    <PhoneFrame>
      <ConnectivityBar online={online} />
      <PunchCard state={state} className="mt-4" />
      <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
        {state === "confirmed" ? "Registro confirmado por el servidor. Ya forma parte de la jornada." : state === "offline" ? "Dispositivo preparado y autorizado por la empresa." : "Comprobante local: aún no es un registro confirmado por el servidor."}
      </p>
    </PhoneFrame>
  );
}

export const offlineSteps: StoryStep[] = [
  { kicker: "Sin conexión", title: "La obra no tiene señal.", body: "El dispositivo fue preparado con anticipación y la empresa autorizó el registro offline.", visual: <OfflinePhone state="offline" online={false} /> },
  { kicker: "Guardado", title: "El marcaje se guarda en el dispositivo.", body: "El trabajador recibe un comprobante local con la hora y el centro.", visual: <OfflinePhone state="local" online={false} /> },
  { kicker: "Pendiente", title: "Queda pendiente de sincronizar.", body: "El panel muestra los marcajes que todavía no llegan; nunca se ocultan.", visual: <OfflinePhone state="pending" online={false} /> },
  { kicker: "Conexión", title: "La conexión se recupera.", body: "Al volver la señal, el envío ocurre en segundo plano.", visual: <OfflinePhone state="syncing" online /> },
  { kicker: "Confirmado", title: "El servidor recibe el registro.", body: "Solo entonces el marcaje se considera confirmado y entra a la jornada.", visual: <OfflinePhone state="confirmed" online /> },
];

export function OfflineSection() {
  return (
    <Section dark labelledBy="offline-title">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-40" aria-hidden />
      <Container className="relative">
        <div className="flex flex-wrap items-center gap-3"><StatusBadge status={checadorFeatures.offline} /><CloudOff className="size-5 text-navy-foreground/60" aria-hidden /></div>
        <SectionTitle dark id="offline-title" className="mt-4" eyebrow="Funcionamiento sin Internet" title="Hasta donde no llega Internet, queremos llevar tu control de asistencia." />
        <div className="mt-12"><StickyStory dark steps={offlineSteps} /></div>
        <p data-reveal className="mt-10 max-w-2xl rounded-2xl border border-navy-foreground/15 p-5 text-sm text-navy-foreground/70">
          El modo offline está en desarrollo. Requerirá preparar previamente el dispositivo y contar con autorización de la empresa. La precisión de la ubicación depende del dispositivo y del entorno; no se garantiza que el GPS funcione en todos los casos.
        </p>
      </Container>
    </Section>
  );
}

export function DashboardSection() {
  return (
    <Section labelledBy="dash-title" className="overflow-hidden">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionTitle id="dash-title" eyebrow="Más que entradas y salidas" title="Todo lo que pasa en tus centros, en una vista." lead="Pendientes visibles, incidencias claras y la información lista para revisar. Panel ilustrativo con datos ficticios." />
          <CtaLink to="/checador" variant="secondary">Explorar Checador Acerca <ArrowRight className="size-4" /></CtaLink>
        </div>
        <div data-reveal className="mt-12"><DashboardMock /></div>
      </Container>
    </Section>
  );
}

const evidence = ["Marcajes originales", "Historial de ajustes", "Motivos de corrección", "Responsables de cada actuación", "Versiones de reportes", "Manifestaciones de conformidad o desacuerdo", "Confirmación independiente del empleador y del trabajador", "Información exportable"];

export function EvidenceSection() {
  return (
    <Section labelledBy="evid-title" className="bg-surface">
      <Container className="grid gap-14 lg:grid-cols-2">
        <div>
          <SectionTitle id="evid-title" eyebrow="Evidencia y transparencia" title="Cada jornada tiene una historia. Conserva su evidencia." lead="Checador Acerca está diseñado para que ningún ajuste borre lo que ocurrió: cada cambio queda documentado y genera una nueva versión." />
          <ul data-stagger className="mt-8 grid gap-3 sm:grid-cols-2">
            {evidence.map((e) => <li key={e} className="rounded-xl border bg-card px-4 py-3 text-sm font-medium">{e}</li>)}
          </ul>
          <p data-reveal className="mt-6 text-xs text-muted-foreground">Las manifestaciones de conformidad no equivalen a una firma electrónica avanzada, y su valor probatorio depende de cada caso.</p>
        </div>
        <div data-reveal className="relative">
          <DemoTag className="mb-4" />
          <ol className="relative space-y-5 border-l-2 border-dashed border-primary/30 pl-8">
            <li className="relative rounded-2xl border bg-card p-5 shadow-soft">
              <span className="absolute -left-[2.6rem] top-5 flex size-6 items-center justify-center rounded-full bg-navy font-mono text-[10px] text-navy-foreground">v1</span>
              <p className="font-mono text-xs text-muted-foreground">Martes · Empleado 063 · Torre Poniente</p>
              <p className="mt-2 text-sm">Entrada <b className="tabular-nums">07:05</b> · Salida <span className="rounded bg-warning-soft px-1.5 font-semibold text-warning">sin registrar</span></p>
              <p className="mt-1 text-xs text-muted-foreground">Marcaje original · conservado</p>
            </li>
            <li className="relative rounded-2xl border bg-card p-5 shadow-soft">
              <span className="absolute -left-[2.6rem] top-5 flex size-6 items-center justify-center rounded-full bg-gradient-brand font-mono text-[10px] text-primary-foreground">v2</span>
              <p className="font-mono text-xs text-muted-foreground">Miércoles 09:14 · Ajuste por Residente de obra</p>
              <p className="mt-2 text-sm">Salida propuesta <b className="tabular-nums">17:30</b></p>
              <p className="mt-1 rounded-lg bg-surface p-2 text-xs">Motivo: “El trabajador olvidó registrar su salida; se confirma con bitácora de obra.”</p>
            </li>
            <li className="relative grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border bg-success-soft p-4 text-sm"><p className="font-semibold text-success">Empleador</p><p className="text-xs">Confirmó la versión 2</p></div>
              <div className="rounded-2xl border bg-warning-soft p-4 text-sm"><p className="font-semibold text-warning">Trabajador</p><p className="text-xs">Pendiente de manifestar conformidad</p></div>
            </li>
          </ol>
        </div>
      </Container>
    </Section>
  );
}

export function EcosystemTeaser() {
  return null;
}

export { Link };
