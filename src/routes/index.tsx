import { createFileRoute } from "@tanstack/react-router";
import { SitePage } from "@/components/site/SitePage";
import { seo } from "@/components/site/primitives";
import { HomeHero } from "@/components/sections/HomeHero";
import { AnywhereSection, DashboardSection, EvidenceSection, HowItWorks, OfflineSection, ProblemSection, ReformaSection } from "@/components/sections/HomeSections";

export const Route = createFileRoute("/")({
  head: () => seo("Checador Acerca", "Control de asistencia y registro electrónico de jornadas para equipos en varios centros de trabajo."),
  component: Index,
});

function Index() {
  return (
    <SitePage>
      <main id="contenido">
        <HomeHero />
        <ReformaSection />
        <ProblemSection />
        <HowItWorks />
        <AnywhereSection />
        <OfflineSection />
        <DashboardSection />
        <EvidenceSection />
      </main>
    </SitePage>
  );
}
