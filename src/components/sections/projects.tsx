import { getTranslations } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { FEATURED_PROJECT_KEYS } from "@/config/projects";
import { SectionHeader } from "@/components/motion";
import { ProjectList } from "@/components/sections/project-list";
import { ProjectSpotlight } from "@/components/sections/project-spotlight";

export async function ProjectsSection() {
  const t = await getTranslations("projects");

  return (
    <section id="projects" className="section-padding border-t border-white/6">
      <div className="container-max">
        <SectionHeader headline={t("headline")} subtitle={t("subtitle")} />
        <ProjectSpotlight headingLevel="h3" />
        <ProjectList headingLevel="h3" keys={FEATURED_PROJECT_KEYS} />
        <Link href="/projects" className="btn btn-secondary mt-10 w-full sm:w-auto">
          {t("viewAll")}
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
    </section>
  );
}
